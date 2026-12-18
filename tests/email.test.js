import assert from 'node:assert/strict';
import test from 'node:test';
import { EMAIL_PATTERN, mailtoUrl } from '../src/lib/email.js';

test('email validation rejects blank, missing-domain and multiple addresses', () => {
  assert.equal(EMAIL_PATTERN.test(''), false);
  assert.equal(EMAIL_PATTERN.test('name@example'), false);
  assert.equal(EMAIL_PATTERN.test('name@example.com, second@example.com'), false);
  assert.equal(EMAIL_PATTERN.test('name+launch@example.com'), true);
});

test('mail drafts preserve text without allowing additional mail headers', () => {
  const draft = mailtoUrl(
    'test@example.com',
    'Textiles & food\r\nbcc: extra@example.com',
    'नमस्ते\nReply here: name+test@example.com & more'
  );
  const url = new URL(draft);
  assert.equal(url.pathname, 'test@example.com');
  assert.deepEqual([...url.searchParams.keys()], ['subject', 'body']);
  assert.equal(url.searchParams.get('subject'), 'Textiles & food bcc: extra@example.com');
  assert.equal(url.searchParams.get('body'), 'नमस्ते\r\nReply here: name+test@example.com & more');
});
