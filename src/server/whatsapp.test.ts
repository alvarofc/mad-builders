import { expect, it, vi } from 'vitest';

vi.mock('./db', () => ({ db: {} }));
vi.mock('../styles/global.css?raw', async () => {
  const { readFileSync } = await import('node:fs');
  return { default: readFileSync(new URL('../styles/global.css', import.meta.url), 'utf8') };
});
import { renderWhatsappInvite } from './email-templates';
import { parseApplication } from './whatsapp';

const answers = (overrides: Record<string, string> = {}) => new URLSearchParams({
  name: '  Ana   García ',
  email: ' Ana@Example.COM ',
  linkedin: '',
  x: 'https://twitter.com/AnaBuilds',
  github: '',
  instagram: '',
  website: '',
  building: 'A scheduling tool for physio clinics. Ten paying clinics in Madrid.',
  ...overrides,
});

it('cleans a valid application', () => {
  expect(parseApplication(answers())).toEqual({
    name: 'Ana García',
    email: 'ana@example.com',
    socialLinks: { x: 'https://x.com/anabuilds' },
    building: 'A scheduling tool for physio clinics. Ten paying clinics in Madrid.',
  });
});

it('asks for at least one profile so we can check the person is real', () => {
  expect(parseApplication(answers({ x: '' }))).toBe('Add at least one profile link so we know who you are.');
  expect(parseApplication(answers({ linkedin: 'https://linkedin.com/feed' }))).toBe('Enter a full https:// link for your LinkedIn profile.');
});

it('rejects missing or thin answers', () => {
  expect(parseApplication(answers({ name: 'A' }))).toBe('Tell us your name.');
  expect(parseApplication(answers({ email: 'not-an-email' }))).toBe('Enter an email we can send the invite to.');
  expect(parseApplication(answers({ building: 'stuff' }))).toBe('Tell us a bit more about what you’re working on.');
  expect(parseApplication(answers({ building: 'x'.repeat(1001) }))).toBe('Keep what you’re working on under 1000 characters.');
});

it('emails the invite link without a list unsubscribe footer', () => {
  const inviteUrl = 'https://chat.whatsapp.com/abc?x=1&y=2';
  const email = renderWhatsappInvite({ name: 'Ana', inviteUrl });
  expect(email.html).toContain('href="https://chat.whatsapp.com/abc?x=1&amp;y=2"');
  expect(email.text).toContain(`Join the WhatsApp group: ${inviteUrl}`);
  expect(email.html).not.toContain('Unsubscribe');
  expect(() => renderWhatsappInvite({ name: 'Ana', inviteUrl: 'http://chat.whatsapp.com/abc' })).toThrow('HTTPS');
});
