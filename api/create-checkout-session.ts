import Stripe from 'stripe';

import { isBillingInterval, isPaidPlan, priceEnvKey } from '../src/lib/plans.js';
import { isValidEmail } from '../src/lib/validation.js';
import {
  type Env,
  HttpError,
  type Request,
  type Response,
  readJsonBody,
  requirePost,
  sendError,
  sendJson,
  siteUrl,
} from './_lib/http.js';

/** The one Stripe call this endpoint makes. A small interface keeps it easy to test. */
export interface CheckoutSessions {
  create(params: Stripe.Checkout.SessionCreateParams): Promise<{ url: string | null }>;
}

export function createCheckoutHandler(deps: { env: Env; sessions: () => CheckoutSessions }) {
  return async function handler(req: Request, res: Response): Promise<void> {
    if (!requirePost(req, res)) return;
    try {
      const body = await readJsonBody(req);
      const { plan, interval, email } = body;

      // The browser only names a plan. The server decides the price.
      if (!isPaidPlan(plan)) throw new HttpError(400, 'Please choose the Creator or Pro plan.');
      if (!isBillingInterval(interval)) throw new HttpError(400, 'Please choose monthly or yearly billing.');
      if (email !== undefined && (typeof email !== 'string' || !isValidEmail(email))) {
        throw new HttpError(400, 'Please enter a valid email address.');
      }

      const priceId = deps.env[priceEnvKey(plan, interval)]?.trim();
      if (!priceId || !deps.env['STRIPE_SECRET_KEY']) {
        throw new HttpError(503, 'Checkout is not set up yet. Please join early access instead.');
      }
      const origin = siteUrl(deps.env);

      const session = await deps.sessions().create({
        mode: 'subscription',
        line_items: [{ price: priceId, quantity: 1 }],
        customer_email: typeof email === 'string' ? email.trim() : undefined,
        allow_promotion_codes: true,
        metadata: { plan, interval },
        success_url: `${origin}/?checkout=success&session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${origin}/?checkout=cancelled#pricing`,
      });
      if (!session.url) throw new HttpError(502, 'Checkout could not start. Please try again.');

      sendJson(res, 200, { url: session.url });
    } catch (error) {
      if (error instanceof Stripe.errors.StripeError) {
        console.error('Stripe checkout error', error.type, error.code);
        sendJson(res, 502, { error: 'Checkout could not start. Please try again.' });
        return;
      }
      sendError(res, error);
    }
  };
}

export default createCheckoutHandler({
  env: process.env,
  sessions: () => new Stripe(process.env['STRIPE_SECRET_KEY'] ?? '').checkout.sessions,
});
