import assert from 'node:assert/strict';
import { Readable } from 'node:stream';
import test from 'node:test';
import { createInquiryHandler } from '../server/inquiries.mjs';
import { validateInquiry } from '../src/lib/inquiry.js';

const requestId = '0e1c2cd1-7fd8-4d80-af66-a0eebb2a2f58';
const inquiry = {
  name: '  Asha Rao ',
  email: 'asha@example.com',
  phone: '+91 12345 67890',
  venture: 'nivala-food',
  type: 'distribution',
  message: 'I would like to discuss regional distribution.',
  requestId,
};

function setup(options) {
  const handle = createInquiryHandler(options);
  return async (body, { method = 'POST', headers = {} } = {}) => {
    const request = Readable.from(body === undefined ? [] : [Buffer.from(body)]);
    request.method = method;
    request.socket = { remoteAddress: '127.0.0.1' };
    request.headers = { host: 'localhost', 'content-type': 'application/json', ...headers };
    let result;
    const response = {
      headers: {},
      setHeader(name, value) { this.headers[name.toLowerCase()] = value; },
      writeHead(status, headers) {
        for (const [name, value] of Object.entries(headers)) this.setHeader(name, value);
        result = { status, headers: this.headers };
      },
      end(value) { result.body = JSON.parse(value); },
    };
    await handle(request, response);
    return result;
  };
}

function post(request, data, headers) {
  return request(JSON.stringify(data), { headers });
}

const configured = { RESEND_API_KEY: 'test-only', INQUIRY_FROM: 'inquiries@example.com', INQUIRY_TO: 'owner@example.com' };

test('server and form share validation for venture, topic, phone and size', () => {
  const { values, errors } = validateInquiry(inquiry);
  assert.equal(values.name, 'Asha Rao');
  assert.deepEqual(errors, {});
  assert.deepEqual(Object.keys(validateInquiry({
    ...inquiry, email: 'a@example.com,b@example.com', venture: 'unknown', type: 'unknown', phone: 'letters', message: 'a',
  }).errors).sort(), ['email', 'message', 'phone', 'type', 'venture']);
});

test('only a provider acceptance confirms submission and retries share a delivery key', async () => {
  const sends = [];
  const request = setup({
    env: configured,
    fetchEmail: async (endpoint, options) => {
      sends.push({ endpoint, headers: options.headers, body: JSON.parse(options.body) });
      return sends.length === 1
        ? Response.json({ message: 'Try again' }, { status: 502 })
        : Response.json({ id: 'accepted-test-only' });
    },
  });
  assert.equal((await post(request, inquiry)).status, 502);
  const response = await post(request, inquiry);
  assert.equal(response.status, 202);
  assert.deepEqual(response.body, { accepted: true });
  assert.equal(sends[0].headers['Idempotency-Key'], sends[1].headers['Idempotency-Key']);
  assert.equal(sends[0].endpoint, 'https://api.resend.com/emails');
  assert.deepEqual(sends[0].body.to, ['owner@example.com']);
  assert.equal(sends[0].body.reply_to, 'asha@example.com');
  assert.equal(sends[0].body.subject, 'Distribution and retail · Nivala Food');
  assert.match(sends[0].body.text, /From: Asha Rao/);
});

test('unconfigured delivery is reported as unavailable', async () => {
  const request = setup({ env: {}, fetchEmail: () => assert.fail('Provider must not be called') });
  const response = await post(request, inquiry);
  assert.equal(response.status, 503);
  assert.match((response.body).error, /unavailable/);
});

test('invalid and cross-origin requests never reach the provider', async () => {
  const request = setup({ env: configured, fetchEmail: () => assert.fail('Provider must not be called') });
  assert.equal((await request(undefined, { method: 'GET' })).status, 405);
  assert.equal((await post(request, inquiry, { origin: 'https://example.org' })).status, 403);
  assert.equal((await post(request, inquiry, { 'content-type': 'text/plain' })).status, 415);
  assert.equal((await post(request, { ...inquiry, website: 'filled' })).status, 422);
  assert.equal((await post(request, { ...inquiry, message: 'x'.repeat(13_000) })).status, 413);
  assert.equal((await post(request, null)).status, 422);
  assert.equal((await request('{')).status, 400);
});

test('per-client rate limits provide Retry-After without calling the provider again', async () => {
  let sends = 0;
  const request = setup({ env: configured, fetchEmail: async () => {
    sends += 1;
    return Response.json({ id: 'accepted-test-only' });
  } });
  for (let index = 0; index < 15; index += 1) {
    assert.equal((await post(request, inquiry)).status, 202);
  }
  const limited = await post(request, inquiry);
  assert.equal(limited.status, 429);
  assert.ok(Number(limited.headers['retry-after']) > 0);
  assert.equal(sends, 15);
});
