import assert from 'node:assert/strict';
import test from 'node:test';
import { isShortCtaLp } from './shortCtaLp.ts';

test('short CTA trial is only the four named landing pages', () => {
  assert.equal(isShortCtaLp('osaka', 'vomit-cleaning'), true);
  assert.equal(isShortCtaLp('osaka', 'odor-removal'), true);
  assert.equal(isShortCtaLp('fukuoka', 'interior-cleaning'), true);
  assert.equal(isShortCtaLp('chiba', 'interior-cleaning'), true);
  assert.equal(isShortCtaLp('osaka', 'seat-cleaning'), false);
  assert.equal(isShortCtaLp('hyogo', 'vomit-cleaning'), false);
  assert.equal(isShortCtaLp('aichi', 'interior-cleaning'), false);
  assert.equal(isShortCtaLp('tokyo', 'interior-cleaning'), false);
  assert.equal(isShortCtaLp('osaka', 'touyu-hoken'), false);
});
