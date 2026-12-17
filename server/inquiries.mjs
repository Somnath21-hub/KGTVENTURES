import { randomUUID } from 'node:crypto';
import { siteConfig } from '../src/data/siteConfig.js';
import { describeInquiry, validateInquiry } from '../src/lib/inquiry.js';

const maxBodyBytes = 12 * 1024;
const payloadTooLarge = Symbol('payload too large');
const windowMs = 10 * 60 * 1000;
const maxPerClient = 15;
const maxTotal = 120;
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/iu;

function reply(response, status, data) {
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  response.end(JSON.stringify(data));
}

function isSameOrigin(request, publicOrigin) {
  if (request.headers['sec-fetch-site'] === 'cross-site') return false;
  const origin = request.headers.origin;
  if (!origin) return true;

  try {
    const source = new URL(origin);
    return publicOrigin ? source.origin === publicOrigin : source.host === request.headers.host;
  } catch {
    return false;
  }
}

async function readBody(request) {
  if (Number(request.headers['content-length']) > maxBodyBytes) return payloadTooLarge;
  const chunks = [];
  let bytes = 0;
  for await (const chunk of request.iterator({ destroyOnReturn: false })) {
    bytes += chunk.length;
    if (bytes > maxBodyBytes) return payloadTooLarge;
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

export function createInquiryHandler({
  env = process.env,
  fetchEmail = globalThis.fetch,
  now = Date.now,
} = {}) {
  const origin = env.VITE_SITE_URL?.trim() ? new URL(env.VITE_SITE_URL).origin : undefined;
  const from = env.INQUIRY_FROM?.trim();
  const apiKey = env.RESEND_API_KEY?.trim();
  const to = env.INQUIRY_TO?.trim() || siteConfig.contact.email;
  const clients = new Map();
  let startsAt = now();
  let total = 0;

  return async function handleInquiry(request, response) {
    if (request.method !== 'POST') {
      response.setHeader('Allow', 'POST');
      return reply(response, 405, { error: 'Use POST to submit an inquiry.' });
    }
    if (!isSameOrigin(request, origin)) return reply(response, 403, { error: 'The inquiry must come from this website.' });
    if (request.headers['content-type']?.split(';', 1)[0].trim().toLowerCase() !== 'application/json') {
      return reply(response, 415, { error: 'Send the inquiry as JSON.' });
    }
    if (!apiKey || !from) return reply(response, 503, { error: 'Online inquiries are unavailable. You can contact us by email.' });

    let input;
    try {
      input = await readBody(request);
    } catch {
      return reply(response, 400, { error: 'The inquiry could not be read.' });
    }
    if (input === payloadTooLarge) {
      response.setHeader('Connection', 'close');
      return reply(response, 413, { error: 'The inquiry is too large.' });
    }
    const { values, errors } = validateInquiry(input);
    if (input?.website || Object.keys(errors).length) {
      return reply(response, 422, { error: 'Review your inquiry details.', fields: errors });
    }

    const time = now();
    if (time - startsAt >= windowMs) {
      clients.clear();
      total = 0;
      startsAt = time;
    }
    const forwarded = env.INQUIRY_TRUST_PROXY === 'true' ? request.headers['x-forwarded-for']?.split(',')[0]?.trim() : '';
    const client = forwarded || request.socket.remoteAddress || 'unknown';
    const used = clients.get(client) || 0;
    if (used >= maxPerClient || total >= maxTotal) {
      response.setHeader('Retry-After', String(Math.ceil((startsAt + windowMs - time) / 1000)));
      return reply(response, 429, { error: 'Too many attempts. Try again later or contact us by email.' });
    }
    clients.set(client, used + 1);
    total += 1;

    const { subject, message } = describeInquiry(values);
    const requestId = typeof input.requestId === 'string' && uuid.test(input.requestId) ? input.requestId : randomUUID();
    try {
      const provider = await fetchEmail('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'Idempotency-Key': `kgt-inquiry/${requestId}`,
        },
        body: JSON.stringify({ from, to: [to], reply_to: values.email, subject, text: message }),
        signal: AbortSignal.timeout(8000),
      });
      const delivery = provider.ok ? await provider.json() : null;
      if (typeof delivery?.id === 'string' && delivery.id.trim()) {
        return reply(response, 202, { accepted: true });
      }
    } catch {
      // The inbox may still receive an accepted attempt. Retries reuse the same request ID.
    }
    return reply(response, 502, { error: 'We couldn’t confirm delivery. Retry the form or contact us by email.' });
  };
}
