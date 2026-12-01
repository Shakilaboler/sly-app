import Stripe from 'stripe';
import { describe, expect, it, vi } from 'vitest';

import { createWebhookHandler } from '../../api/stripe-webhook.js';
import { fakeRequest, fakeResponse } from './helpers.js';

const SECRET = 'whsec_test_secret_for_unit_tests';
// Real signature checks from the Stripe library, with no network calls.
const stripe = new Stripe('sk_unit_test_placeholder');

function signedRequest(payload: string, secret = SECRET) {
  const signature = stripe.webhooks.generateTestHeaderString({ payload, secret });
  return fakeRequest('POST', payload, { 'stripe-signature': signature });
}

function setup() {
  const onEvent = vi.fn().mockResolvedValue(undefined);
  const handler = createWebhookHandler({
    env: { STRIPE_WEBHOOK_SECRET: SECRET },
    verifier: () => stripe.webhooks,
    onEvent,
  });
  return { handler, onEvent };
}

const event = (type: string) => JSON.stringify({ id: 'evt_1', object: 'event', type, data: { object: {} } });

describe('POST /api/stripe-webhook', () => {
  it('accepts a correctly signed event and handles it', async () => {
    const { handler, onEvent } = setup();
    const info = vi.spyOn(console, 'info').mockImplementation(() => undefined);
    const response = fakeResponse();
    await handler(signedRequest(event('checkout.session.completed')), response.res);
    expect(response.status()).toBe(200);
    expect(onEvent).toHaveBeenCalledWith(expect.objectContaining({ type: 'checkout.session.completed' }));
    info.mockRestore();
  });

  it('acknowledges events it does not act on', async () => {
    const { handler, onEvent } = setup();
    const response = fakeResponse();
    await handler(signedRequest(event('invoice.created')), response.res);
    expect(response.status()).toBe(200);
    expect(onEvent).not.toHaveBeenCalled();
  });

  it('rejects a forged signature', async () => {
    const { handler, onEvent } = setup();
    const response = fakeResponse();
    await handler(signedRequest(event('checkout.session.completed'), 'whsec_wrong_secret'), response.res);
    expect(response.status()).toBe(400);
    expect(onEvent).not.toHaveBeenCalled();
  });

  it('rejects a missing signature', async () => {
    const { handler } = setup();
    const response = fakeResponse();
    await handler(fakeRequest('POST', event('checkout.session.completed')), response.res);
    expect(response.status()).toBe(400);
  });

  it('fails closed when the secret is not set', async () => {
    const handler = createWebhookHandler({ env: {}, verifier: () => stripe.webhooks });
    const response = fakeResponse();
    await handler(signedRequest(event('checkout.session.completed')), response.res);
    expect(response.status()).toBe(503);
  });
});
