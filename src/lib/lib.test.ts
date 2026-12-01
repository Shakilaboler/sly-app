import { describe, expect, it, vi } from 'vitest';

import { ApiError, joinEarlyAccess, startCheckout } from './api-client';
import { PLANS, isBillingInterval, isPaidPlan, periodPrice, priceEnvKey } from './plans';
import { cleanName, isValidEmail, validateEarlyAccess } from './validation';
import { analyzeWriting } from './voice-snapshot';

describe('plans', () => {
  const creator = PLANS.find((plan) => plan.id === 'creator')!;

  it('charges yearly at a 20 percent discount', () => {
    expect(periodPrice(creator, 'month')).toBe(15);
    expect(periodPrice(creator, 'year')).toBe(144);
  });

  it('maps each paid plan to its own price variable', () => {
    expect(priceEnvKey('creator', 'month')).toBe('STRIPE_PRICE_CREATOR_MONTHLY');
    expect(priceEnvKey('pro', 'year')).toBe('STRIPE_PRICE_PRO_YEARLY');
  });

  it('only treats creator and pro as paid plans', () => {
    expect(isPaidPlan('creator')).toBe(true);
    expect(isPaidPlan('free')).toBe(false);
    expect(isPaidPlan('__proto__')).toBe(false);
    expect(isBillingInterval('year')).toBe(true);
    expect(isBillingInterval('week')).toBe(false);
  });
});

describe('validation', () => {
  it('checks emails', () => {
    expect(isValidEmail('shakila@example.com')).toBe(true);
    expect(isValidEmail(' shakila@example.com ')).toBe(true);
    expect(isValidEmail('shakila@example')).toBe(false);
    expect(isValidEmail('shakila example.com')).toBe(false);
  });

  it('cleans names and reports missing fields', () => {
    expect(cleanName('  Shakila    Boler ')).toBe('Shakila Boler');
    expect(validateEarlyAccess({ name: '', email: 'bad' })).toEqual({
      name: 'Please enter your name.',
      email: 'Please enter a valid email address.',
    });
    expect(validateEarlyAccess({ name: 'Shakila', email: 'a@b.co' })).toEqual({});
  });
});

describe('voice snapshot', () => {
  it('needs a real sample', () => {
    expect(analyzeWriting('Too short.')).toBeNull();
  });

  it('measures a casual, upbeat sample', () => {
    const sample =
      "Hey team! I'm so excited. We shipped the update today! Can't wait to hear what you think. " +
      'The update fixes the update flow. Thanks again!';
    const snapshot = analyzeWriting(sample)!;
    expect(snapshot.words).toBe(25);
    expect(snapshot.sentences).toBe(6);
    expect(snapshot.traits).toContain('Short, punchy sentences');
    expect(snapshot.traits).toContain('Conversational tone');
    expect(snapshot.traits).toContain('High energy');
    expect(snapshot.signatureWords[0]).toBe('update');
  });

  it('measures a formal sample', () => {
    const sample =
      'Please find attached the quarterly report, which summarizes revenue, expenses and the projected ' +
      'budget for the coming fiscal year in considerable detail for the review committee.';
    const snapshot = analyzeWriting(sample)!;
    expect(snapshot.traits).toContain('Long, flowing sentences');
    expect(snapshot.traits).toContain('Formal tone');
    expect(snapshot.contractionRate).toBe(0);
  });
});

describe('api client', () => {
  const ok = (body: unknown) => vi.fn().mockResolvedValue(Response.json(body));

  it('returns the Stripe checkout url', async () => {
    const fetchFn = ok({ url: 'https://checkout.stripe.com/c/pay/cs_1' });
    await expect(startCheckout('pro', 'month', fetchFn)).resolves.toBe(
      'https://checkout.stripe.com/c/pay/cs_1',
    );
    expect(JSON.parse(fetchFn.mock.calls[0]?.[1].body)).toEqual({ plan: 'pro', interval: 'month' });
  });

  it('refuses to redirect anywhere except Stripe', async () => {
    await expect(
      startCheckout('pro', 'month', ok({ url: 'https://evil.example/pay' })),
    ).rejects.toBeInstanceOf(ApiError);
  });

  it('passes server messages through', async () => {
    const fetchFn = vi
      .fn()
      .mockResolvedValue(Response.json({ error: 'Checkout is not set up yet.' }, { status: 503 }));
    await expect(startCheckout('pro', 'month', fetchFn)).rejects.toThrow('Checkout is not set up yet.');
  });

  it('explains network failures', async () => {
    const fetchFn = vi.fn().mockRejectedValue(new TypeError('Failed to fetch'));
    await expect(joinEarlyAccess({ name: 'a', email: 'a@b.co', plan: 'free' }, fetchFn)).rejects.toThrow(
      /Could not reach the server/,
    );
  });
});
