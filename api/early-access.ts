import { cleanName, validateEarlyAccess } from '../src/lib/validation.js';
import {
  type Env,
  HttpError,
  type Request,
  type Response,
  readJsonBody,
  requirePost,
  sendError,
  sendJson,
} from './_lib/http.js';

const PLANS = new Set(['free', 'creator', 'pro']);

/**
 * Adds a person to the early access list by forwarding name, email and plan to a
 * webhook you control (for example a form service or a spreadsheet automation).
 * The writing sample never leaves the browser.
 */
export function createEarlyAccessHandler(deps: { env: Env; fetchFn: typeof fetch }) {
  return async function handler(req: Request, res: Response): Promise<void> {
    if (!requirePost(req, res)) return;
    try {
      const body = await readJsonBody(req);
      const name = typeof body['name'] === 'string' ? body['name'] : '';
      const email = typeof body['email'] === 'string' ? body['email'] : '';
      const plan = typeof body['plan'] === 'string' && PLANS.has(body['plan']) ? body['plan'] : 'free';

      const errors = validateEarlyAccess({ name, email });
      const firstError = errors.name ?? errors.email;
      if (firstError) throw new HttpError(400, firstError);

      const webhook = deps.env['EARLY_ACCESS_WEBHOOK_URL']?.trim();
      if (!webhook?.startsWith('https://')) {
        throw new HttpError(503, 'Early access sign-up is not open yet. Please check back soon.');
      }

      const forwarded = await deps.fetchFn(webhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName(name),
          email: email.trim(),
          plan,
          signedUpAt: new Date().toISOString(),
        }),
      });
      if (!forwarded.ok) throw new HttpError(502, 'We could not save your sign-up. Please try again.');

      sendJson(res, 200, { ok: true });
    } catch (error) {
      sendError(res, error);
    }
  };
}

export default createEarlyAccessHandler({ env: process.env, fetchFn: fetch });
