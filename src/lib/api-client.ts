import type { BillingInterval, PaidPlanId } from './plans';

/** An error with a message that is safe to show on the page. */
export class ApiError extends Error {
  override readonly name = 'ApiError';
}

async function postJson<T>(path: string, body: unknown, fetchFn: typeof fetch): Promise<T> {
  let response: Response;
  try {
    response = await fetchFn(path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  } catch {
    throw new ApiError('Could not reach the server. Check your connection and try again.');
  }

  const data: unknown = await response.json().catch(() => null);
  const message =
    typeof data === 'object' && data !== null && typeof (data as { error?: unknown }).error === 'string'
      ? (data as { error: string }).error
      : null;

  if (!response.ok) {
    throw new ApiError(message ?? 'Something went wrong. Please try again.');
  }
  return data as T;
}

/** Creates a Stripe Checkout session and returns the URL to send the visitor to. */
export async function startCheckout(
  plan: PaidPlanId,
  interval: BillingInterval,
  fetchFn: typeof fetch = fetch,
): Promise<string> {
  const { url } = await postJson<{ url?: unknown }>(
    '/api/create-checkout-session',
    { plan, interval },
    fetchFn,
  );
  if (typeof url !== 'string' || !url.startsWith('https://checkout.stripe.com/')) {
    throw new ApiError('Checkout could not start. Please try again.');
  }
  return url;
}

export async function joinEarlyAccess(
  details: { name: string; email: string; plan: string },
  fetchFn: typeof fetch = fetch,
): Promise<void> {
  await postJson('/api/early-access', details, fetchFn);
}
