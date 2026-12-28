import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const mobile = JSON.parse(
  readFileSync(new URL('../data/fvMobileManifest.json', import.meta.url), 'utf8'),
) as Record<string, { variants: { src: string; width: number }[] }>;

test('mobile first-view crops exist for the shared strip images', () => {
  for (const src of [
    '/images/kw/rinser-work.jpg',
    '/images/kw/vomit-stain.webp',
    '/images/kw/sienta3retume-before.jpg',
    '/images/kw/shanai-nioi.png',
  ]) {
    const entry = mobile[src];
    assert.ok(entry, src);
    assert.equal(entry.variants.some((variant) => variant.src.includes('/images/opt/fv-mobile/')), true, src);
    assert.equal(entry.variants.some((variant) => variant.width === 480), true, src);
  }
});
