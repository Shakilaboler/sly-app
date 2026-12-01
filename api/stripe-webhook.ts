import Stripe from 'stripe';

import {
  type Env,
  HttpError,
  type Request,
  type Response,
  readRawBody,
  requirePost,
  sendError,
  sendJson,
} from './_lib/http.js';

/** Event types this endpoint acts on. Configure the same list in the Stripe dashboard. */
export const HANDLED_EVENTS = new Set([
  'checkout.session.completed',
  'customer.subscription.created',
  'customer.subscription.updated',
  'customer.subscription.deleted',
]);

export interface WebhookVerifier {
  constructEvent(payload: Buffer, signature: string, secret: string): Stripe.Event;
}

/**
 * Receives Stripe events. The signature is checked against the raw body before
 * anything is trusted. Logs hold only ids, never customer details.
 */
export function createWebhookHandler(deps: {
  env: Env;
  verifier: () => WebhookVerifier;
  onEvent?: (event: Stripe.Event) => Promise<void>;
}) {
  return async function handler(req: Request, res: Response): Promise<void> {
    if (!requirePost(req, res)) return;
    try {
      const secret = deps.env['STRIPE_WEBHOOK_SECRET'];
      if (!secret) throw new HttpError(503, 'Webhook is not set up.');

      const signature = req.headers['stripe-signature'];
      if (typeof signature !== 'string') throw new HttpError(400, 'Missing Stripe signature.');

      let event: Stripe.Event;
      try {
        event = deps.verifier().constructEvent(await readRawBody(req), signature, secret);
      } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(400, 'Invalid Stripe signature.');
      }

      if (HANDLED_EVENTS.has(event.type)) {
        console.info('Stripe event', event.type, event.id);
        // Account provisioning goes here once SLY has a user database.
        await deps.onEvent?.(event);
      }
      sendJson(res, 200, { received: true });
    } catch (error) {
      sendError(res, error);
    }
  };
}

export default createWebhookHandler({
  env: process.env,
  verifier: () => new Stripe(process.env['STRIPE_SECRET_KEY'] ?? '').webhooks,
});
