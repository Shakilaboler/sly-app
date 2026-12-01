import type { IncomingMessage, ServerResponse } from 'node:http';

export type Request = IncomingMessage & { body?: unknown };
export type Response = ServerResponse;
export type Env = Readonly<Record<string, string | undefined>>;

/** Largest request body the API accepts. Real requests are a few hundred bytes. */
const MAX_BODY_BYTES = 64 * 1024;

export class HttpError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

export function sendJson(res: Response, status: number, data: unknown): void {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(data));
}

export function sendError(res: Response, error: unknown): void {
  if (error instanceof HttpError) {
    sendJson(res, error.status, { error: error.message });
    return;
  }
  // Never leak internal details to the visitor.
  console.error('Unexpected API error', error instanceof Error ? error.message : error);
  sendJson(res, 500, { error: 'Something went wrong. Please try again.' });
}

export function requirePost(req: Request, res: Response): boolean {
  if (req.method === 'POST') return true;
  res.setHeader('Allow', 'POST');
  sendJson(res, 405, { error: 'Method not allowed.' });
  return false;
}

/** Reads the raw request body. Needed to verify Stripe webhook signatures. */
export async function readRawBody(req: Request): Promise<Buffer> {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk as string);
    size += buffer.length;
    if (size > MAX_BODY_BYTES) throw new HttpError(413, 'Request is too large.');
    chunks.push(buffer);
  }
  return Buffer.concat(chunks);
}

/** Parses a JSON object body. Works whether or not the platform already parsed it. */
export async function readJsonBody(req: Request): Promise<Record<string, unknown>> {
  let parsed: unknown = req.body;
  if (parsed === undefined) {
    const raw = (await readRawBody(req)).toString('utf8');
    try {
      parsed = raw ? JSON.parse(raw) : {};
    } catch {
      throw new HttpError(400, 'Request body must be valid JSON.');
    }
  } else if (typeof parsed === 'string') {
    try {
      parsed = JSON.parse(parsed);
    } catch {
      throw new HttpError(400, 'Request body must be valid JSON.');
    }
  }
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    throw new HttpError(400, 'Request body must be a JSON object.');
  }
  return parsed as Record<string, unknown>;
}

/**
 * The public site address. Read from the environment, never from the Host header,
 * so a forged header cannot change where Stripe sends people after checkout.
 */
export function siteUrl(env: Env): string {
  const value = env['SITE_URL']?.trim();
  if (!value) throw new HttpError(503, 'Checkout is not set up yet.');
  const url = new URL(value);
  if (url.protocol !== 'https:' && url.hostname !== 'localhost' && url.hostname !== '127.0.0.1') {
    throw new HttpError(503, 'Checkout is not set up yet.');
  }
  return url.origin;
}
