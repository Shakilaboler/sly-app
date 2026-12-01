import { describe, expect, it, vi } from 'vitest';

import { createEarlyAccessHandler } from '../../api/early-access.js';
import { fakeRequest, fakeResponse } from './helpers.js';

const WEBHOOK = 'https://hooks.example.com/sly';

async function call(body: unknown, env: Record<string, string> = { EARLY_ACCESS_WEBHOOK_URL: WEBHOOK }) {
  const fetchFn = vi.fn().mockResolvedValue(new Response('ok'));
  const handler = createEarlyAccessHandler({ env, fetchFn });
  const response = fakeResponse();
  await handler(fakeRequest('POST', JSON.stringify(body)), response.res);
  return { response, fetchFn };
}

describe('POST /api/early-access', () => {
  it('forwards a clean sign-up to the webhook', async () => {
    const { response, fetchFn } = await call({
      name: '  Shakila   Boler ',
      email: 'shakila@example.com',
      plan: 'pro',
    });
    expect(response.status()).toBe(200);
    const [url, init] = fetchFn.mock.calls[0] ?? [];
    expect(url).toBe(WEBHOOK);
    const sent = JSON.parse(init.body);
    expect(sent).toMatchObject({ name: 'Shakila Boler', email: 'shakila@example.com', plan: 'pro' });
    expect(sent).not.toHaveProperty('sample');
  });

  it('validates name and email', async () => {
    const noName = await call({ name: ' ', email: 'a@b.co' });
    expect(noName.response.status()).toBe(400);
    const badEmail = await call({ name: 'Shakila', email: 'nope' });
    expect(badEmail.response.status()).toBe(400);
    expect(badEmail.fetchFn).not.toHaveBeenCalled();
  });

  it('falls back to the free plan for unknown plans', async () => {
    const { fetchFn } = await call({ name: 'Shakila', email: 'a@b.co', plan: 'gold' });
    expect(JSON.parse(fetchFn.mock.calls[0]?.[1].body).plan).toBe('free');
  });

  it('says sign-up is closed when no https webhook is set', async () => {
    const { response, fetchFn } = await call({ name: 'Shakila', email: 'a@b.co' }, {});
    expect(response.status()).toBe(503);
    expect(fetchFn).not.toHaveBeenCalled();
    const insecure = await call(
      { name: 'Shakila', email: 'a@b.co' },
      { EARLY_ACCESS_WEBHOOK_URL: 'http://x.test' },
    );
    expect(insecure.response.status()).toBe(503);
  });
});
