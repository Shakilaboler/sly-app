import { Readable } from 'node:stream';

import type { Request, Response } from '../../api/_lib/http.js';

/** A fake incoming request that streams the given body. */
export function fakeRequest(method: string, body?: string, headers: Record<string, string> = {}): Request {
  const stream = Readable.from(body === undefined ? [] : [Buffer.from(body)]) as unknown as Request;
  stream.method = method;
  stream.headers = headers;
  return stream;
}

export interface FakeResponse {
  res: Response;
  status: () => number;
  json: () => Record<string, unknown>;
  header: (name: string) => string | undefined;
}

/** A fake response that records what the handler sends. */
export function fakeResponse(): FakeResponse {
  const headers = new Map<string, string>();
  let body = '';
  const res = {
    statusCode: 200,
    setHeader(name: string, value: string) {
      headers.set(name.toLowerCase(), String(value));
      return res;
    },
    end(chunk?: string) {
      body = chunk ?? '';
      return res;
    },
  };
  return {
    res: res as unknown as Response,
    status: () => res.statusCode,
    json: () => JSON.parse(body) as Record<string, unknown>,
    header: (name) => headers.get(name.toLowerCase()),
  };
}
