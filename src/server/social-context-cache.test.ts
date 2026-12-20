import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { PgDialect } from 'drizzle-orm/pg-core';
import type { SocialSnapshot } from '../lib/socials';

const state = vi.hoisted(() => ({
  cache: new Map<string, any>(), snapshots: new Map<string, any>(), fetch: vi.fn(),
}));
vi.mock('./db', async () => {
  const { socialCache } = await import('./schema');
  const params = (condition: any) => new PgDialect().sqlToQuery(condition).params;
  const snapshotKey = (row: any) => JSON.stringify([row.userId, row.projectId, row.account, row.observedOn]);
  return { db: {
    select: () => ({ from: (table: unknown) => ({ where: (condition: any) => {
      const values = params(condition);
      if (table === socialCache) return Promise.resolve([state.cache.get(values[0] as string)]);
      return { orderBy: () => ({ limit: async () => [...state.snapshots.values()]
        .filter(row => row.userId === values[0] && row.projectId === values[1] && row.account === values[2])
        .map(row => ({ payload: row.payload })) }) };
    } }) }),
    insert: () => ({ values: (row: any) => ({
      onConflictDoNothing: () => ({ returning: async () => {
        if (state.cache.has(row.key)) return [];
        state.cache.set(row.key, { ...row }); return [{ key: row.key }];
      } }),
      onConflictDoUpdate: async () => { state.snapshots.set(snapshotKey(row), row); },
    }) }),
    update: () => ({ set: (values: any) => ({ where: async (condition: any) => {
      Object.assign(state.cache.get(params(condition)[0] as string), values);
    } }) }),
  } };
});
vi.mock('./social-posts', async original => ({
  ...await original<typeof import('./social-posts')>(), fetchSocialAccount: state.fetch,
}));
import { gatherSocialContext } from './social-context';

beforeEach(() => {
  vi.stubEnv('TWITTERAPI_IO_KEY', 'fixture');
  vi.stubEnv('BLIPBIRD_API_KEY', 'fixture');
  vi.stubEnv('HARVESTAPI_KEY', 'fixture');
});
afterEach(() => { vi.unstubAllEnvs(); });

beforeEach(() => { state.cache.clear(); state.snapshots.clear(); state.fetch.mockReset(); });

it('shares provider claims across users and caps manual refreshes even across concurrent callers', async () => {
  const now = new Date('2026-09-16T12:00:00Z');
  const account = 'https://x.com/stock';
  const snapshot: SocialSnapshot = {
    platform: 'x', scope: 'company', account, providerId: '1', observedAt: now.toISOString(),
    followers: 1000, description: 'Stock for cafés.', warnings: [], posts: [{
      platform: 'x', scope: 'company', account, url: `${account}/status/1`, text: 'Released Stock.',
      publishedAt: '2026-09-15T12:00:00Z',
    }],
  };
  const gather = (user: string, refresh = false) => gatherSocialContext(
    user, 'stock-project', {}, { x: account }, new Date('2026-09-13T22:00:00Z'), now, undefined, refresh,
  );
  let release!: (value: SocialSnapshot) => void;
  state.fetch.mockImplementationOnce(() => new Promise<SocialSnapshot>(resolve => { release = resolve; }));
  const first = gather('alice');
  await vi.waitFor(() => expect(state.fetch).toHaveBeenCalledOnce());
  await gather('bob');
  expect(state.fetch).toHaveBeenCalledOnce();
  release(snapshot);
  expect((await first).posts).toHaveLength(1);
  expect((await gather('bob')).posts).toHaveLength(1);
  expect(state.fetch).toHaveBeenCalledOnce();
  expect([...state.snapshots.values()].map(row => row.userId).sort()).toEqual(['alice', 'bob']);

  state.fetch.mockImplementationOnce(() => new Promise<SocialSnapshot>(resolve => { release = resolve; }));
  const refreshed = gather('alice', true);
  await vi.waitFor(() => expect(state.fetch).toHaveBeenCalledTimes(2));
  expect((await gather('bob', true)).posts).toHaveLength(1);
  expect(state.fetch).toHaveBeenCalledTimes(2);
  release({ ...snapshot, followers: 1200 });
  await refreshed;
  await gather('bob', true);
  await gather('alice', true);
  await gather('charlie', true);
  expect(state.fetch).toHaveBeenCalledTimes(2);
  expect([...state.snapshots.values()].every(row => row.payload.followers === 1200)).toBe(true);
});

it('allows one new attempt after switching away from a failed X provider on the same day', async () => {
  const now = new Date('2026-09-16T12:00:00Z');
  const gather = () => gatherSocialContext('alice', 'stock-project', {}, { x: 'https://x.com/stock' },
    new Date('2026-09-13T22:00:00Z'), now);
  state.fetch.mockRejectedValue(new Error('provider unavailable'));
  try {
    vi.stubEnv('X_SOCIAL_PROVIDER', 'twitterapi');
    await gather();
    await gather();
    expect(state.fetch).toHaveBeenCalledOnce();
    vi.stubEnv('X_SOCIAL_PROVIDER', 'blipbird');
    await gather();
    await gather();
    expect(state.fetch).toHaveBeenCalledTimes(2);
  } finally {
    vi.unstubAllEnvs();
  }
});

it('keeps the daily slot available when the selected key is configured later', async () => {
  const now = new Date('2026-09-16T12:00:00Z');
  const gather = () => gatherSocialContext('alice', 'stock-project', {}, { x: 'https://x.com/stock' },
    new Date('2026-09-13T22:00:00Z'), now);
  vi.stubEnv('X_SOCIAL_PROVIDER', 'blipbird');
  vi.stubEnv('BLIPBIRD_API_KEY', '');
  await gather();
  expect(state.cache.size).toBe(0);
  expect(state.fetch).not.toHaveBeenCalled();
  vi.stubEnv('BLIPBIRD_API_KEY', 'configured');
  state.fetch.mockResolvedValue({ observedAt: now.toISOString(), posts: [], warnings: [], followers: null });
  await gather();
  await gather();
  expect(state.fetch).toHaveBeenCalledOnce();
  expect(state.snapshots.size).toBe(1);
});

it('can reuse a ready X page after the selected key is removed', async () => {
  const now = new Date('2026-09-16T12:00:00Z');
  const gather = (user: string) => gatherSocialContext(user, 'stock-project', {}, { x: 'https://x.com/stock' },
    new Date('2026-09-13T22:00:00Z'), now);
  vi.stubEnv('X_SOCIAL_PROVIDER', 'blipbird');
  state.fetch.mockResolvedValue({ observedAt: now.toISOString(), posts: [], warnings: [], followers: null });
  await gather('alice');
  vi.stubEnv('BLIPBIRD_API_KEY', '');
  await gather('bob');
  expect(state.snapshots.size).toBe(2);
  expect(state.fetch).toHaveBeenCalledOnce();
  expect(state.cache.size).toBe(1);
});

it('keeps a saved page after an X provider switch until refresh or the next UTC day', async () => {
  const start = new Date('2026-09-13T22:00:00Z');
  const today = new Date('2026-09-16T23:59:00Z');
  const tomorrow = new Date('2026-09-17T00:01:00Z');
  const gather = (now: Date, refresh = false) => gatherSocialContext('alice', 'stock-project', {},
    { x: 'https://x.com/stock' }, start, now, undefined, refresh);
  state.fetch.mockImplementation(async (_source, now: Date) => ({
    observedAt: now.toISOString(), posts: [], warnings: [], followers: null,
  }));
  vi.stubEnv('X_SOCIAL_PROVIDER', 'twitterapi');
  await gather(today);
  vi.stubEnv('X_SOCIAL_PROVIDER', 'blipbird');
  await gather(today);
  expect(state.fetch).toHaveBeenCalledOnce();
  await gather(today, true);
  await gather(today, true);
  expect(state.fetch).toHaveBeenCalledTimes(2);
  await gather(tomorrow);
  expect(state.fetch).toHaveBeenCalledTimes(3);
});
