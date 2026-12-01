import { describe, expect, it, vi } from 'vitest';

import { createCheckoutHandler } from '../../api/create-checkout-session.js';
import { fakeRequest, fakeResponse } from './helpers.js';

const ENV = {
  SITE_URL: 'https://sly.example.com',
  STRIPE_SECRET_KEY: 'test-key',
  STRIPE_PRICE_CREATOR_MONTHLY: 'price_creator_month',
  STRIPE_PRICE_CREATOR_YEARLY: 'price_creator_year',
  STRIPE_PRICE_PRO_MONTHLY: 'price_pro_month',
  STRIPE_PRICE_PRO_YEARLY: 'price_pro_year',
};

function setup(env: Record<string, string | undefined> = ENV) {
  const create = vi.fn().mockResolvedValue({ url: 'https://checkout.stripe.com/c/pay/cs_test_1' });
  const handler = createCheckoutHandler({ env, sessions: () => ({ create }) });
  return { handler, create };
}

async function call(
  handler: ReturnType<typeof setup>['handler'],
  body: unknown,
  method = 'POST',
  headers = {},
) {
  const response = fakeResponse();
  await handler(fakeRequest(method, JSON.stringify(body), headers), response.res);
  return response;
}

describe('POST /api/create-checkout-session', () => {
  it('creates a subscription session with the server-side price for the plan', async () => {
    const { handler, create } = setup();
    const response = await call(handler, { plan: 'pro', interval: 'year' });

    expect(response.status()).toBe(200);
    expect(response.json()).toEqual({ url: 'https://checkout.stripe.com/c/pay/cs_test_1' });
    const params = create.mock.calls[0]?.[0];
    expect(params.mode).toBe('subscription');
    expect(params.line_items).toEqual([{ price: 'price_pro_year', quantity: 1 }]);
    expect(params.metadata).toEqual({ plan: 'pro', interval: 'year' });
  });

  it('builds return links from SITE_URL, not from the Host header', async () => {
    const { handler, create } = setup();
    await call(handler, { plan: 'creator', interval: 'month' }, 'POST', { host: 'evil.example' });
    const params = create.mock.calls[0]?.[0];
    expect(params.success_url).toBe(
      'https://sly.example.com/?checkout=success&session_id={CHECKOUT_SESSION_ID}',
    );
    expect(params.cancel_url).toBe('https://sly.example.com/?checkout=cancelled#pricing');
  });

  it('ignores price ids sent by the browser', async () => {
    const { handler, create } = setup();
    await call(handler, { plan: 'creator', interval: 'month', priceId: 'price_attacker' });
    expect(create.mock.calls[0]?.[0].line_items[0].price).toBe('price_creator_month');
  });

  it.each([
    [{ plan: 'free', interval: 'month' }, /Creator or Pro/],
    [{ plan: 'enterprise', interval: 'month' }, /Creator or Pro/],
    [{ plan: 'pro', interval: 'weekly' }, /monthly or yearly/],
    [{ plan: 'pro', interval: 'month', email: 'not-an-email' }, /valid email/],
  ])('rejects bad input %j', async (body, message) => {
    const { handler, create } = setup();
    const response = await call(handler, body);
    expect(response.status()).toBe(400);
    expect(String(response.json()['error'])).toMatch(message);
    expect(create).not.toHaveBeenCalled();
  });

  it('rejects invalid JSON and other methods', async () => {
    const { handler } = setup();
    const bad = fakeResponse();
    await handler(fakeRequest('POST', '{oops'), bad.res);
    expect(bad.status()).toBe(400);

    const get = fakeResponse();
    await handler(fakeRequest('GET'), get.res);
    expect(get.status()).toBe(405);
    expect(get.header('Allow')).toBe('POST');
  });

  it('says checkout is not set up when keys or prices are missing', async () => {
    const { handler, create } = setup({ SITE_URL: ENV.SITE_URL });
    const response = await call(handler, { plan: 'pro', interval: 'month' });
    expect(response.status()).toBe(503);
    expect(create).not.toHaveBeenCalled();
  });

  it('hides Stripe errors from the visitor', async () => {
    const create = vi.fn().mockRejectedValue(new Error('No such price: price_pro_month'));
    const handler = createCheckoutHandler({ env: ENV, sessions: () => ({ create }) });
    const errorLog = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const response = await call(handler, { plan: 'pro', interval: 'month' });
    expect(response.status()).toBe(500);
    expect(JSON.stringify(response.json())).not.toContain('price_pro_month');
    errorLog.mockRestore();
  });
});
