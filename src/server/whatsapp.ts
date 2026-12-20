import { createHash } from 'node:crypto';
import { and, desc, eq, isNull, or, sql } from 'drizzle-orm';
import { z } from 'zod';
import { normalizeSocialUrl, socialPlatforms, type SocialLinks } from '../lib/socials';
import { db } from './db';
import { renderWhatsappInvite } from './email-templates';
import { whatsappApplication } from './schema';

export type WhatsappApplicationInput = {
  name: string;
  email: string;
  socialLinks: SocialLinks;
  building: string;
};

// Returns the cleaned answers, or a message to show the person.
export function parseApplication(form: URLSearchParams): WhatsappApplicationInput | string {
  const name = (form.get('name') ?? '').trim().replace(/\s+/g, ' ');
  if (name.length < 2 || name.length > 80) return 'Tell us your name.';
  const email = z.email().max(254).safeParse((form.get('email') ?? '').trim().toLowerCase());
  if (!email.success) return 'Enter an email we can send the invite to.';
  const building = (form.get('building') ?? '').trim();
  if (building.length < 20) return 'Tell us a bit more about what you’re working on.';
  if (building.length > 1000) return 'Keep what you’re working on under 1000 characters.';

  const socialLinks: SocialLinks = {};
  for (const { key, label } of socialPlatforms) {
    try {
      const link = normalizeSocialUrl(form.get(key) ?? '', key);
      if (link) socialLinks[key] = link;
    } catch {
      return `Enter a full https:// link for your ${label} profile.`;
    }
  }
  if (!Object.keys(socialLinks).length) return 'Add at least one profile link so we know who you are.';

  return { name, email: email.data, socialLinks, building };
}

// First answers win. Nothing proves the sender owns the email, so a second
// submission must not replace what an organizer is about to judge.
export async function submitApplication(input: WhatsappApplicationInput) {
  await db.insert(whatsappApplication).values(input).onConflictDoNothing({ target: whatsappApplication.email });
}

const needsAction = or(
  eq(whatsappApplication.status, 'pending'),
  and(eq(whatsappApplication.status, 'approved'), isNull(whatsappApplication.inviteSentAt)),
);

// Everything that still needs an organizer, oldest first, plus the latest decisions.
export async function listApplications() {
  // One snapshot for both lists, so a decision made mid-read can't show a request twice.
  return db.transaction(async (tx) => {
    const open = await tx.select().from(whatsappApplication).where(needsAction).orderBy(whatsappApplication.createdAt);
    const decided = await tx.select().from(whatsappApplication).where(sql`not (${needsAction})`).orderBy(desc(whatsappApplication.reviewedAt)).limit(50);
    return { open, decided };
  }, { isolationLevel: 'repeatable read', accessMode: 'read only' });
}

export async function reviewApplication(id: string, decision: 'approved' | 'rejected', reviewerId: string) {
  const [row] = await db
    .update(whatsappApplication)
    .set({ status: decision, reviewedBy: reviewerId, reviewedAt: sql`now()`, updatedAt: sql`now()` })
    .where(and(eq(whatsappApplication.id, id), eq(whatsappApplication.status, 'pending')))
    .returning();
  return row ?? null;
}

export async function getUnsentInvite(id: string) {
  const [row] = await db
    .select()
    .from(whatsappApplication)
    .where(and(eq(whatsappApplication.id, id), eq(whatsappApplication.status, 'approved'), isNull(whatsappApplication.inviteSentAt)))
    .limit(1);
  return row ?? null;
}

export async function sendWhatsappInvite(application: { id: string; name: string; email: string }) {
  const apiKey = import.meta.env.RESEND_API_KEY;
  if (!apiKey) throw new Error('RESEND_API_KEY is missing');
  const inviteUrl = import.meta.env.WHATSAPP_INVITE_URL;
  if (!inviteUrl) throw new Error('WHATSAPP_INVITE_URL is missing');
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST', signal: AbortSignal.timeout(10_000),
    headers: {
      Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json',
      // Resend drops repeats of the same key for 24 hours, so a double click sends one email.
      // The link is part of the key: after a link reset, the retry carries a new body.
      'Idempotency-Key': `whatsapp-invite:${application.id}:${createHash('sha256').update(inviteUrl).digest('hex').slice(0, 16)}`,
    },
    body: JSON.stringify({
      from: 'mad.builders <hello@email.mad.builders>', to: [application.email],
      ...renderWhatsappInvite({ name: application.name, inviteUrl }),
    }),
  });
  if (!response.ok) throw new Error(`Resend returned ${response.status}`);
  await db
    .update(whatsappApplication)
    .set({ inviteSentAt: sql`now()`, updatedAt: sql`now()` })
    .where(eq(whatsappApplication.id, application.id));
}
