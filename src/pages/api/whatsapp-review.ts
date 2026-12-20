import type { APIRoute } from 'astro';
import { isOrganizer } from '../../server/organizers';
import { allowWrite } from '../../server/rate-limit';
import { getUnsentInvite, reviewApplication, sendWhatsappInvite } from '../../server/whatsapp';

export const prerender = false;

const fail = (message: string, status = 400) => new Response(message, { status });

export const POST: APIRoute = async ({ request, locals, url, redirect }) => {
  if (!locals.user) return fail('Sign in first.', 401);
  if (request.headers.get('origin') !== url.origin) return fail('This request could not be verified.', 403);
  if (!(await isOrganizer(locals.user.id))) return fail('Not found.', 404);
  if (!(await allowWrite(request, locals.user.id, 'whatsapp-review'))) return fail('Too many attempts. Try again in a minute.', 429);

  const data = await request.formData();
  const id = String(data.get('id') ?? '');
  const action = String(data.get('action') ?? '');
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) return fail('Unknown request.');

  let application;
  if (action === 'approve' || action === 'reject') {
    application = await reviewApplication(id, action === 'approve' ? 'approved' : 'rejected', locals.user.id);
    if (!application) return redirect('/join/review?notice=stale', 303);
    if (action === 'reject') return redirect('/join/review', 303);
  } else if (action === 'resend') {
    application = await getUnsentInvite(id);
    if (!application) return redirect('/join/review?notice=stale', 303);
  } else {
    return fail('Unknown review action.');
  }

  try {
    await sendWhatsappInvite(application);
  } catch (cause) {
    console.error('whatsapp invite failed', cause instanceof Error ? cause.message : 'unknown error');
    return redirect('/join/review?notice=unsent', 303);
  }
  return redirect('/join/review', 303);
};
