import { afterEach, expect, it, vi } from 'vitest';
import { normalizeSocialUrl } from '../lib/socials';
import { xReadsAvailable, fetchSocialAccount, inSocialWeek, socialAccounts } from './social-posts';
vi.mock('node:timers/promises', () => ({ setTimeout: vi.fn().mockResolvedValue(undefined) }));
import { setTimeout as delay } from 'node:timers/promises';

afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); vi.clearAllMocks(); vi.mocked(delay).mockResolvedValue(undefined); });
const now = new Date('2026-09-16T12:00:00Z');
const source = { platform: 'x' as const, scope: 'personal' as const, account: 'https://x.com/builder' };
const tweet = (id: string, extra = {}) => ({ id, text: 'Shipped the beta.', createdAt: '2026-09-15T12:00:00Z', author: { userName: 'builder' },
  likeCount: 80, replyCount: 12, retweetCount: 4, quoteCount: 2, viewCount: 900, ...extra });

it('keeps personal and company X reads from colliding during rate-limit retries', async () => {
  vi.stubEnv('TWITTERAPI_IO_KEY', 'test-key');
  let elapsed = 0;
  let lastRead = -5000;
  vi.mocked(delay).mockImplementation(async milliseconds => { elapsed += Number(milliseconds); });
  vi.stubGlobal('fetch', vi.fn().mockImplementation(async (url: URL) => {
    if (elapsed - lastRead < 5000) return { ok: false, status: 429, headers: new Headers() };
    lastRead = elapsed;
    const handle = url.searchParams.get('userName');
    return { ok: true, json: async () => url.pathname.endsWith('/info')
      ? { data: { id: handle, userName: handle, followers: 100 } }
      : { tweets: [tweet('1', { author: { userName: handle } })] } };
  }));
  const results = await Promise.all([fetchSocialAccount(source, now),
    fetchSocialAccount({ ...source, scope: 'company', account: 'https://x.com/stock' }, now)]);
  for (const result of results) {
    expect(result.posts).toHaveLength(1);
    expect(result.followers).toBe(100);
    expect(result.warnings).toEqual([]);
  }
  expect(delay).toHaveBeenCalledTimes(3);
});

it('does not wait beyond the retry budget or retry a cancelled read', async () => {
  vi.stubEnv('TWITTERAPI_IO_KEY', 'test-key');
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 429, headers: new Headers({ 'retry-after': '11' }) }));
  await expect(fetchSocialAccount(source, now)).rejects.toThrow('provider_unavailable');
  expect(delay).not.toHaveBeenCalled();
  expect(fetch).toHaveBeenCalledTimes(2);
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 429, headers: new Headers() }));
  vi.mocked(delay).mockRejectedValue(new DOMException('Aborted', 'AbortError'));
  await expect(fetchSocialAccount(source, now)).rejects.toThrow('provider_unavailable');
  expect(fetch).toHaveBeenCalledTimes(2);
});

it.each([false, true])('retries a rate-limited Twitter read once, preserving the successful profile (still limited: %s)', async stillLimited => {
  vi.stubEnv('TWITTERAPI_IO_KEY', 'test-key');
  let postCalls = 0;
  const fetch = vi.fn().mockImplementation(async (url: URL) => {
    if (url.pathname.endsWith('/info')) return { ok: true, json: async () => ({ data: { id: '123', userName: 'builder', followers: 1100 } }) };
    if (++postCalls === 1 || stillLimited) return { ok: false, status: 429, headers: new Headers() };
    return { ok: true, json: async () => ({ data: { tweets: [tweet('1')] } }) };
  });
  vi.stubGlobal('fetch', fetch);
  const result = await fetchSocialAccount(source, now);
  expect(delay).toHaveBeenCalledWith(5100, undefined, { signal: expect.any(AbortSignal) });
  expect(postCalls).toBe(2);
  expect(fetch.mock.calls.filter(([url]) => url.pathname.endsWith('/info'))).toHaveLength(1);
  expect(result.followers).toBe(1100);
  expect(result.posts).toHaveLength(stillLimited ? 0 : 1);
  if (stillLimited) expect(result.warnings[0]).toContain('rate limit');
  else expect(result.warnings).toEqual([]);
});

it('normalizes links and rejects unsafe or non-profile URLs', () => {
  expect(normalizeSocialUrl(' https://twitter.com/Builder/?s=20 ', 'x')).toBe('https://x.com/builder');
  expect(normalizeSocialUrl('', 'x')).toBeUndefined();
  for (const url of ['http://x.com/builder', 'https://x.com.evil.test/builder', 'https://x.com@evil.test/builder', 'https://x.com/builder/status/1', 'https://x.com/home', 'https://x.com:444/builder', 'javascript:alert(1)']) expect(() => normalizeSocialUrl(url, 'x')).toThrow();
  expect(() => normalizeSocialUrl('https://linkedin.com/company/acme', 'linkedin')).toThrow();
  expect(() => normalizeSocialUrl('https://linkedin.com/in/alice', 'linkedin', true)).toThrow();
  expect(socialAccounts({ x: 'https://twitter.com/Builder' }, { x: 'https://x.com/builder' })).toEqual([{ ...source, scope: 'company' }]);
});

it('reads dated engagement and followers, includes authored replies, and excludes other authors, reposts and future posts', async () => {
  vi.stubEnv('TWITTERAPI_IO_KEY', 'test-key');
  const fetch = vi.fn().mockImplementation(async (url: URL) => ({ ok: true, json: async () => url.pathname.endsWith('/info')
    ? { data: { id: '123', userName: 'Builder', followers: 1100, description: 'Building Stock for cafés.' } }
    : { tweets: [tweet('1'), tweet('2', { isReply: true }), tweet('3', { author: { userName: 'stranger' } }), tweet('4', { retweeted_tweet: {} }),
      tweet('5', { createdAt: '2026-10-01' }), tweet('6', { createdAt: 'not-a-date' })] } }));
  vi.stubGlobal('fetch', fetch);
  const result = await fetchSocialAccount(source, now);
  expect(result.posts).toHaveLength(2);
  expect(result.posts[1].isReply).toBe(true);
  expect(result.posts[0].engagement).toEqual({ likes: 80, comments: 12, shares: 6, views: 900 });
  expect(result).toMatchObject({ providerId: '123', followers: 1100, observedAt: now.toISOString(), warnings: [] });
  expect(fetch.mock.calls.every(([url, options]) => url.origin === 'https://api.twitterapi.io' && options.redirect === 'error' && options.headers['X-API-Key'] === 'test-key')).toBe(true);
});

it('uses the company LinkedIn endpoints and never treats missing counts as zero', async () => {
  vi.stubEnv('HARVESTAPI_KEY', 'test-key');
  const fetch = vi.fn().mockImplementation(async (url: URL) => ({ ok: true, json: async () => url.pathname.endsWith('company-posts')
    ? { status: 200, elements: [{ content: 'Released Stock.', linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:1',
      author: { universalName: 'stock' }, postedAt: { timestamp: Date.parse('2026-09-15T12:00:00Z') }, engagement: { likes: 20, comments: 3 } }] }
    : { status: 200, element: { id: '1', universalName: 'stock', description: 'Stock for cafés.' } } }));
  vi.stubGlobal('fetch', fetch);
  const result = await fetchSocialAccount({ platform: 'linkedin', scope: 'company', account: 'https://linkedin.com/company/stock' }, now);
  expect(result.followers).toBeNull();
  expect(result.posts[0].engagement).toEqual({ likes: 20, comments: 3, shares: null, views: null });
  expect(fetch.mock.calls[0][0].searchParams.get('company')).toBe('https://linkedin.com/company/stock');
  expect(fetch.mock.calls[1][0].searchParams.get('url')).toBe('https://linkedin.com/company/stock');
});

it('keeps posts when profile lookup fails and does not expose provider errors', async () => {
  vi.stubEnv('TWITTERAPI_IO_KEY', 'test-key');
  vi.stubGlobal('fetch', vi.fn().mockImplementation(async (url: URL) => ({ ok: true, json: async () => url.pathname.endsWith('/info')
    ? { data: { id: 'wrong', userName: 'stranger', followers: 9000 } } : { tweets: [tweet('1')] } })));
  const result = await fetchSocialAccount(source, now);
  expect(result.posts).toHaveLength(1);
  expect(result.followers).toBeNull();
  expect(result.warnings).toHaveLength(1);
  vi.stubEnv('TWITTERAPI_IO_KEY', '');
  await expect(fetchSocialAccount(source, now)).rejects.toThrow('provider_unavailable');
});

it('uses Madrid calendar weeks through daylight saving and excludes future timestamps', () => {
  const start = new Date('2026-10-18T22:00:00Z');
  const after = new Date('2026-10-27');
  expect(inSocialWeek('2026-10-25T22:59:59Z', start, after)).toBe(true);
  expect(inSocialWeek('2026-10-25T23:00:00Z', start, after)).toBe(false);
  expect(inSocialWeek('2026-10-19T12:00:00Z', start, start)).toBe(false);
});

it('reads personal LinkedIn posts and follower counts from HarvestAPI responses', async () => {
  vi.stubEnv('HARVESTAPI_KEY', 'test-key');
  const fetch = vi.fn().mockImplementation(async (url: URL) => ({ ok: true, json: async () => url.pathname.endsWith('profile-posts')
    ? { status: 200, elements: [{ content: 'Launched Stock.', linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:1',
      author: { publicIdentifier: 'alice' }, postedAt: { date: '2026-09-15T12:00:00Z' }, engagement: { likes: 20, comments: 3, shares: 2 } }] }
    : { status: 200, element: { id: '123', publicIdentifier: 'alice', followerCount: 250, headline: 'Building Stock.' } } }));
  vi.stubGlobal('fetch', fetch);
  const result = await fetchSocialAccount({ platform: 'linkedin', scope: 'personal', account: 'https://linkedin.com/in/alice' }, now);
  expect(result).toMatchObject({ providerId: '123', followers: 250, warnings: [] });
  expect(result.posts).toHaveLength(1);
  expect(fetch.mock.calls[0][0].searchParams.get('profile')).toBe('https://linkedin.com/in/alice');
  expect(fetch.mock.calls[1][0].searchParams.get('main')).toBe('true');
});

it('starts each X read timeout only when the queue admits it', async () => {
  vi.stubEnv('TWITTERAPI_IO_KEY', 'test-key');
  const timeout = vi.spyOn(AbortSignal, 'timeout');
  let release!: () => void;
  const waiting = new Promise<void>(resolve => { release = resolve; });
  vi.stubGlobal('fetch', vi.fn().mockImplementation(async (url: URL) => {
    await waiting;
    return { ok: true, json: async () => url.pathname.endsWith('/info')
      ? { data: { id: '123', userName: 'builder', followers: 100 } } : { tweets: [tweet('1')] } };
  }));
  try {
    const result = fetchSocialAccount(source, now);
    await Promise.resolve();
    expect(timeout).toHaveBeenCalledTimes(1);
    release();
    await result;
    expect(timeout).toHaveBeenCalledTimes(2);
  } finally { release(); timeout.mockRestore(); }
});

it('uses the selected X credentials for both the timeline and the follower count', async () => {
  vi.stubEnv('X_SOCIAL_PROVIDER', 'blipbird');
  vi.stubEnv('BLIPBIRD_API_KEY', 'timeline-key');
  vi.stubEnv('TWITTERAPI_IO_KEY', 'legacy-key');
  const fetch = vi.fn().mockImplementation(async (url: URL) => Response.json(url.pathname.endsWith('/info')
    ? { data: { userName: 'Builder', followers: 23 } }
    : { data: { tweets: [tweet('1', { isReply: true })] } }));
  vi.stubGlobal('fetch', fetch);
  expect(xReadsAvailable()).toBe(true);
  const snapshot = await fetchSocialAccount(source, now);
  expect(snapshot).toMatchObject({ followers: 23, posts: [{ isReply: true }], warnings: [] });
  expect(fetch).toHaveBeenCalledTimes(2);
  for (const [url, options] of fetch.mock.calls) {
    expect(url.origin).toBe('https://api.blipbird.com');
    expect(url.searchParams.get('userName')).toBe('builder');
    expect(options).toMatchObject({ redirect: 'error', headers: { 'X-API-Key': 'timeline-key' } });
    if (url.pathname.endsWith('/last_tweets')) expect(url.searchParams.get('includeReplies')).toBe('true');
  }
});

it('disables X in settings and at read time when only the other key is set', async () => {
  vi.stubEnv('X_SOCIAL_PROVIDER', 'blipbird');
  vi.stubEnv('TWITTERAPI_IO_KEY', 'legacy-key');
  vi.stubEnv('BLIPBIRD_API_KEY', '');
  const fetch = vi.fn();
  vi.stubGlobal('fetch', fetch);
  expect(xReadsAvailable()).toBe(false);
  await expect(fetchSocialAccount(source, now)).rejects.toThrow('provider_unavailable');
  expect(fetch).not.toHaveBeenCalled();
});

it('warns about an invalid selector without logging its contents or enabling X', () => {
  const error = vi.spyOn(console, 'error').mockImplementation(() => {});
  try {
    vi.stubEnv('X_SOCIAL_PROVIDER', 'wrong-value');
    vi.stubEnv('TWITTERAPI_IO_KEY', 'old-key');
    expect(xReadsAvailable()).toBe(false);
    expect(error).toHaveBeenCalledWith(expect.stringContaining('Invalid X_SOCIAL_PROVIDER'));
    expect(JSON.stringify(error.mock.calls)).not.toMatch(/wrong-value|old-key/);
  } finally {
    error.mockRestore();
  }
});
