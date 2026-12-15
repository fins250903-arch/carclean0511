import assert from 'node:assert/strict';
import test from 'node:test';
import { getAdKeywordPage } from '../data/adKeywordPages.ts';
import { generateAdKeywordRegionMetadata, generateRegionMetadata } from './seo.ts';
import { extendShortRegionalDescription } from './regionalMetaDescription.ts';

const INTERIOR =
  '愛知県対応の出張車内クリーニング。シート洗浄・消臭までプロが駐車場で施工。';
const SHORTEST = '千葉県の出張 車内 清掃専門店。最短即日対応。';
const KEROSENE =
  '愛知県対応。灯油こぼしは引火・臭い・材質痛みのリスク大。早急な洗浄と臭気対策を優先します。';

test('short passenger descriptions gain the published price, attendance, and hours', () => {
  const after = extendShortRegionalDescription(INTERIOR, '/regions/aichi/interior-cleaning/');
  assert.equal(after.startsWith(INTERIOR), true);
  assert.equal(after.includes('。。'), false);
  assert.equal(after.includes('洗浄1席 18,000円'), true);
  assert.equal(after.includes('作業中、お客様の立ち会いは不要です。'), true);
  assert.equal(after.includes('24時間'), true);
  assert.equal(after.includes('出張費'), false);
  assert.equal(after.includes('写真'), false);
  assert.equal(after.includes('ベタつく'), false);
  assert.equal(after.includes('最短即日'), false);
  assert.ok(after.length >= 80 && after.length <= 110, String(after.length));
});

test('the shortest passenger description still lands in range without a new claim', () => {
  const after = extendShortRegionalDescription(SHORTEST, '/regions/chiba/mobile-cleaning/');
  assert.equal(after.startsWith(SHORTEST), true);
  assert.equal(after.includes('最短即日'), true);
  assert.ok(after.length >= 80 && after.length <= 120, `${after.length} ${after}`);
});

test('descriptions that are already 60 characters stay unchanged', () => {
  const kept = 'あ'.repeat(60);
  assert.equal(extendShortRegionalDescription(kept, '/regions/aichi/'), kept);
  assert.equal(extendShortRegionalDescription(`${kept}い`, '/regions/aichi/'), `${kept}い`);
});

test('truck, bus, and kerosene descriptions do not gain a price', () => {
  const truck = extendShortRegionalDescription(SHORTEST, '/regions/chiba-truck/');
  const bus = extendShortRegionalDescription(SHORTEST, '/regions/aichi/area/nagoya-bus/');
  const kerosene = extendShortRegionalDescription(KEROSENE, '/regions/aichi/touyu-kobosi/');
  for (const text of [truck, bus, kerosene]) {
    assert.equal(text.includes('18,000'), false, text);
    assert.equal(text.includes('作業中、お客様の立ち会いは不要です。'), true, text);
    assert.equal(text.includes('24時間'), true, text);
    assert.ok(text.length <= 120, `${text.length} ${text}`);
  }
  assert.equal(kerosene.startsWith(KEROSENE), true);
  assert.ok(kerosene.length >= 80 && kerosene.length <= 110, `${kerosene.length} ${kerosene}`);
});

test('a fact already in the description is not repeated', () => {
  const priced = '愛知県の車内清掃。洗浄1席 18,000円。';
  const after = extendShortRegionalDescription(priced, '/regions/aichi/seat-senjo/');
  assert.equal(after.split('18,000').length - 1, 1);
  assert.equal(after.includes('。。'), false);
});

test('keyword and region metadata use the longer description for meta and og', () => {
  const kw = getAdKeywordPage('interior-cleaning');
  assert.ok(kw);
  const meta = generateAdKeywordRegionMetadata('愛知県', '/regions/aichi/interior-cleaning/', kw);
  assert.equal(meta.description?.startsWith(INTERIOR), true);
  assert.equal(meta.description, meta.openGraph?.description);
  assert.equal(meta.description, meta.twitter?.description);
  assert.ok((meta.description?.length ?? 0) >= 80);

  const truck = generateRegionMetadata('千葉県', '/regions/chiba-truck/', 'truck').description ?? '';
  assert.equal(truck.includes('29,000円'), true);
  assert.equal(truck.includes('立ち会い'), false);
});
