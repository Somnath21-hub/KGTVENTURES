import assert from 'node:assert/strict';
import test from 'node:test';
import { pageMetadata, publicPaths } from '../src/data/pageMetadata.js';

test('all public routes have unique page titles and resolve to canonical paths', () => {
  const metadata = publicPaths.map(pageMetadata);
  assert.deepEqual(metadata.map(({ path }) => path), publicPaths);
  assert.equal(new Set(metadata.map(({ title }) => title)).size, publicPaths.length);
  assert.ok(metadata.every(({ description, noindex }) => description && !noindex));
});

test('Uphaarly legacy URLs and encoded brand slugs use the canonical route', () => {
  assert.equal(pageMetadata('/brands/upharly').path, '/brands/uphaarly');
  assert.equal(pageMetadata('/brands/%75pha arly').noindex, true);
  assert.equal(pageMetadata('/brands/%75phaarly/').path, '/brands/uphaarly');
  assert.ok(!publicPaths.includes('/brands/upharly'));
});

test('unknown and malformed paths stay out of the index', () => {
  for (const path of ['/missing', '/brands/unknown', '/brands/%', '/__proto__']) {
    assert.equal(pageMetadata(path).noindex, true);
  }
});
