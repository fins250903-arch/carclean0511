import assert from 'node:assert/strict';
import test from 'node:test';
import { isDedicatedOdorTheme } from './dedicatedOdorTheme.ts';

test('dedicated odor themes are the three smell pages, including their live aliases', () => {
  for (const slug of ['ac-nioi', 'ac-kusai', 'kuruma-nioi-keshi', 'odor-removal', 'shanai-shoshu']) {
    assert.equal(isDedicatedOdorTheme(slug), true, slug);
  }
  for (const slug of ['shanai-nioi', 'mold-odor', 'vomit-cleaning', 'touyu-kobosi', 'interior-cleaning']) {
    assert.equal(isDedicatedOdorTheme(slug), false, slug);
  }
});
