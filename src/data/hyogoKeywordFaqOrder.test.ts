import assert from 'node:assert/strict';
import test from 'node:test';
import { getAioKeywordContent, buildAioContentFaqs } from './aioKeywordContent.ts';
import { batch1ExtraFaqs } from './adLpBatch1FirstView.ts';
import { batch2ExtraFaqs } from './adLpBatch2FirstView.ts';
import { batch3ExtraFaqs } from './adLpBatch3FirstView.ts';
import {
  HYOGO_KEYWORD_FAQ_HEAD,
  hyogoKeywordFaqHead,
  reorderHyogoKeywordFaqs,
} from './hyogoKeywordFaqOrder.ts';
import { buildDisplayedFaqs, generateJsonLd } from '../lib/seo.ts';

function displayedFaqs(kwSlug: string) {
  const regionName = '兵庫県';
  const aioKw = getAioKeywordContent(kwSlug);
  const keywordExtraFaqs = [
    ...(aioKw?.extraFaqs ?? []),
    ...batch1ExtraFaqs('hyogo', kwSlug),
    ...batch2ExtraFaqs('hyogo', kwSlug),
    ...batch3ExtraFaqs('hyogo', kwSlug),
  ];
  return buildDisplayedFaqs({
    niche: 'car',
    regionName,
    extraFaqs: buildAioContentFaqs(regionName, {
      includeExtended: false,
      extraFaqs: keywordExtraFaqs,
    }),
  });
}

test('four Hyogo keyword pages lead with the approved questions and keep the rest in order', () => {
  for (const [slug, head] of Object.entries(HYOGO_KEYWORD_FAQ_HEAD)) {
    const before = displayedFaqs(slug);
    for (const question of head) {
      assert.equal(before.some((faq) => faq.q === question), true, `${slug}: ${question}`);
    }
    const after = reorderHyogoKeywordFaqs('hyogo', slug, before);
    assert.deepEqual(after.slice(0, 5).map((faq) => faq.q), [...head], slug);
    const remainingBefore = before.filter((faq) => !head.includes(faq.q)).map((faq) => faq.q);
    assert.deepEqual(after.slice(5).map((faq) => faq.q), remainingBefore, slug);
    assert.equal(after.length, before.length, slug);
    const beforeAnswers = new Map(before.map((faq) => [faq.q, faq.a]));
    for (const faq of after) {
      assert.equal(faq.a, beforeAnswers.get(faq.q), `${slug}: ${faq.q}`);
    }
  }
});

test('other regions and other Hyogo keyword pages keep the shared FAQ order', () => {
  const faqs = displayedFaqs('interior-cleaning');
  assert.equal(hyogoKeywordFaqHead('osaka', 'interior-cleaning'), undefined);
  assert.equal(hyogoKeywordFaqHead('hyogo', 'ac-nioi'), undefined);
  assert.deepEqual(reorderHyogoKeywordFaqs('osaka', 'interior-cleaning', faqs), faqs);
  assert.deepEqual(reorderHyogoKeywordFaqs('hyogo', 'ac-nioi', faqs), faqs);
});

test('Hyogo FAQPage schema uses the same reordered questions as the page list', () => {
  for (const slug of Object.keys(HYOGO_KEYWORD_FAQ_HEAD)) {
    const faqs = reorderHyogoKeywordFaqs('hyogo', slug, displayedFaqs(slug));
    const graph = generateJsonLd('兵庫県', `/regions/hyogo/${slug}`, undefined, 'car', { faqItems: faqs });
    const faqPage = graph.find((node) => node['@type'] === 'FAQPage') as {
      mainEntity: { name: string }[];
    };
    assert.deepEqual(
      faqPage.mainEntity.map((item) => item.name),
      faqs.map((faq) => faq.q),
      slug,
    );
  }
});
