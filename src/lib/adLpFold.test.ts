import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8');

const keywordPage = read('../pages/regions/[region]/[kw].astro');
const faq = read('../components/sections/FAQ.astro');
const extras = read('../components/sections/KeywordAioExtras.astro');
const seo = read('./seo.ts');
const fold = read('../components/ui/Fold.astro');

test('ad keyword LPs collapse long sections and leave the first view open', () => {
  for (const marker of [
    '<AdLpIntentGuide block={intentGuide} fold />',
    '<Pricing regionName={regionName} niche={pageNiche} hideCtaBanner={shortLp} />',
    '<KeywordAioExtras',
    '<AIOContent',
    '<Comparison displayName={displayName} fold />',
    '<FAQ',
    '<EmergencyChecklist',
    '<Flow niche={pageNiche} regionName={regionName} fold />',
    '<AreaCoverage regionName={regionName} fold />',
  ]) {
    assert.equal(keywordPage.includes(marker), true, marker);
  }
  assert.match(keywordPage, /<FAQ[\s\S]*?extraFaqs=\{aioExtraFaqs\}[\s\S]*?fold/);
  assert.match(keywordPage, /situationDiagnosis=\{aioKw\?\.situationDiagnosis\}\s+fold/);
  const hero = keywordPage.match(/<Hero\b[^]*?\/>/);
  const problem = keywordPage.match(/<Problem\b[^]*?\/>/);
  const pricing = keywordPage.match(/<Pricing\b[^]*?\/>/);
  assert.ok(hero && problem && pricing);
  assert.equal(hero[0].includes('fold'), false);
  assert.equal(problem[0].includes('fold={shortLp}'), true);
  assert.equal(pricing[0].includes('fold'), false);
  assert.equal(
    keywordPage.includes('<Pricing regionName={regionName} niche={pageNiche} hideCtaBanner fold={dedicatedTheme} />'),
    true,
  );
  assert.equal(keywordPage.includes('<CancelPolicy />'), true);
  assert.equal(keywordPage.includes('<Benefits fold={shortLp} />'), true);
});

test('folded FAQ answers stay in the HTML and region pages stay expanded', () => {
  assert.equal(faq.includes('const useDetails = fold || faq.collapsed === true;'), true);
  assert.equal(faq.includes('useDetails ? ('), true);
  assert.equal(faq.includes('<details class="faq-details'), true);
  assert.equal(faq.includes('<h3 class="text-lg font-bold text-gray-800 mt-1">{faq.q}</h3>'), true);
  assert.equal(faq.includes('<p class="text-gray-600 leading-relaxed mt-1">'), true);
  assert.equal(faq.includes('fold = false'), true);
});

test('diagnosis heading used by speakable CSS stays an h2 inside its article', () => {
  const article = extras.slice(extras.indexOf('id="situation-diagnosis"'));
  assert.equal(article.includes('<h2 slot="summary"'), true);
  assert.equal(seo.includes("'#emergency-checklist h2'"), true);
  assert.equal(seo.includes("'#situation-diagnosis h2'"), true);
  assert.equal(seo.includes("'#aio-content .bg-blue-50'"), true);
});

test('detail sections are closed until tapped', () => {
  assert.equal(fold.includes('<details class="lp-fold">'), true);
  assert.equal(fold.includes(' open'), false);
  assert.equal(fold.includes('fold = false'), true);
});
