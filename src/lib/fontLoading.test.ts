import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const SYSTEM_SANS =
  '"Hiragino Sans", "Hiragino Kaku Gothic ProN", "Hiragino Kaku Gothic Pro", "Yu Gothic", "YuGothic", "Meiryo", "Noto Sans JP", "Noto Sans CJK JP", sans-serif';

test('landing pages do not download Google Fonts', () => {
  const layout = readFileSync(new URL('../layouts/MainLayout.astro', import.meta.url), 'utf8');
  assert.equal(layout.includes('fonts.googleapis.com'), false);
  assert.equal(layout.includes('fonts.gstatic.com'), false);
  assert.equal(layout.includes('Noto+Sans+JP'), false);
});

test('the shared sans stack is the device Japanese gothic', () => {
  const css = readFileSync(new URL('../styles/globals.css', import.meta.url), 'utf8');
  assert.match(css, new RegExp(`--font-sans:\\s*${SYSTEM_SANS.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')};`));
  assert.match(css, /font-family:\s*var\(--font-sans\)/);
  assert.equal(css.includes('fonts.googleapis.com'), false);
});
