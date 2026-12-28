import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { contactButtonCard } from './chatContactButtons.ts';

const read = (relative: string) => readFileSync(new URL(relative, import.meta.url), 'utf8');

const LINE_BUTTON_FILES = [
  '../components/sections/Hero.astro',
  '../components/sections/FloatingCTA.tsx',
  '../components/sections/CTA.astro',
  '../components/sections/TroubleSympathy.astro',
  '../components/sections/Pricing.astro',
  '../components/sections/ContactForm.tsx',
  '../components/sections/Closing.astro',
  '../components/sections/Campaign.astro',
  '../components/sections/AnswerTarget.astro',
  '../components/sections/AdLpQuickFacts.astro',
  '../components/blog/BlogConversionCta.astro',
  '../components/touyu/TouyuButtons.astro',
];

test('LINE buttons use the approved label and do not keep the old button labels', () => {
  for (const file of LINE_BUTTON_FILES) {
    const source = read(file);
    assert.equal(source.includes('LINEでお問合せ'), true, file);
    assert.equal(source.includes('LINE問合せ'), false, file);
  }
  assert.equal(read('../components/touyu/TouyuButtons.astro').includes('LINEで相談'), false);
  assert.equal(read('../components/sections/CTA.astro').includes('相談無料'), true);
  assert.equal(read('../components/sections/FloatingCTA.tsx').includes("lineNote = '相談無料'"), true);
  assert.equal(read('../components/sections/TroubleSympathy.astro').includes('24時間受付中・LINEで相談'), false);
  assert.equal(read('../components/sections/TroubleSympathy.astro').includes('24時間受付中'), true);
  assert.equal(read('../components/sections/Hero.astro').includes('相談無料'), true);
  assert.equal(read('../components/sections/Hero.astro').includes('LINEで相談'), true);
  assert.equal(read('../components/sections/ReserveForm.tsx').includes('この内容をLINEで送る'), true);
});

test('chat LINE button default label is the approved wording', () => {
  const plain = contactButtonCard('070-8428-0866', 'https://lin.ee/Xs8Orp2');
  const noted = contactButtonCard('070-8428-0866', 'https://lin.ee/Xs8Orp2', '仮予約メモ');
  assert.equal(plain[1]?.text, 'LINEでお問合せ');
  assert.equal(noted[1]?.text, 'この内容で問合せ');
});

test('shared landing copy drops the approved strong phrases and keeps the caution', () => {
  const solution = read('../components/sections/Solution.astro');
  const roadmap = read('../components/sections/Roadmap.astro');
  const reasons = read('../components/sections/Reasons.astro');
  const comparison = read('../components/sections/Comparison.astro');
  const aio = read('../data/aioKeywordContent.ts');
  assert.equal(solution.includes('その場で洗浄・乾燥'), true);
  assert.equal(solution.includes('原因から消臭洗浄'), true);
  assert.equal(solution.includes('当日仕上げ'), false);
  assert.equal(solution.includes('完全消臭'), false);
  assert.equal(roadmap.includes('スピード対応'), true);
  assert.equal(roadmap.includes('圧倒的スピード対応'), false);
  assert.equal(reasons.includes('スピード対応'), true);
  assert.equal(reasons.includes('圧倒的スピード対応'), false);
  assert.equal(reasons.includes('車内嘔吐の消臭に自信を持つ理由です。'), true);
  assert.equal(reasons.includes('絶対的な自信'), false);
  assert.equal(comparison.includes('プロによる丁寧な車内洗浄を'), true);
  assert.equal(comparison.includes('やり直し不要の『一生モノ』の品質を'), false);
  assert.equal(reasons.includes('ディーラーの1/3の価格'), true);
  assert.equal(aio.includes('完全消臭が困難'), true);
});
