import assert from 'node:assert/strict';
import test from 'node:test';
import { regions } from './regions.ts';
import { resolveBatch1FirstView } from './adLpBatch1FirstView.ts';
import { AIO_EXTENDED_FAQS } from './aioKeywordContent.ts';
import { faqData } from './seoData.ts';
import { batch2ExtraFaqs, resolveBatch2FirstView } from './adLpBatch2FirstView.ts';

test('batch 2 matches each ad keyword and leaves batch 1 pages alone', () => {
  const osakaAc = resolveBatch2FirstView('osaka', 'ac-nioi', '大阪府');
  assert.equal(osakaAc?.mainTitle, '大阪の車のエアコン臭いを、洗浄で改善');
  assert.equal(osakaAc?.highlightLine1, '車のエアコン臭い');
  assert.equal(osakaAc?.benefit.includes('エアコンをつけたときの臭い'), true);

  const okinawaAc = resolveBatch2FirstView('okinawa', 'ac-nioi', '沖縄県');
  assert.equal(okinawaAc?.mainTitle.includes('車のエアコンが臭い'), true);
  assert.equal(okinawaAc?.subtitle.includes('エアコンカビ'), true);
  assert.equal(okinawaAc?.mainTitle.includes('沖縄本島'), true);

  const gunmaAcClean = resolveBatch2FirstView('gunma', 'car-ac-cleaning', '群馬県');
  assert.equal(gunmaAcClean?.mainTitle.includes('エアコンクリーニング'), true);
  assert.equal(gunmaAcClean?.subtitle.includes('車 エアコンクリーニング'), true);

  const fukuokaSeat = resolveBatch2FirstView('fukuoka', 'seat-cleaning', '福岡県');
  assert.equal(fukuokaSeat?.mainTitle.includes('車シートクリーニング'), true);
  assert.equal(fukuokaSeat?.highlightLine1, '車シートクリーニング');

  const okinawaCabin = resolveBatch2FirstView('okinawa', 'shanai-nioi', '沖縄県');
  assert.equal(okinawaCabin?.mainTitle.includes('車内の臭い'), true);
  assert.equal(okinawaCabin?.mainTitle.includes('水没'), false);

  const osakaUrine = resolveBatch2FirstView('osaka', 'oshikko', '大阪府');
  assert.equal(osakaUrine?.mainTitle, '大阪の車のおしっこを、座席から洗浄');
  assert.equal(osakaUrine?.subtitle.includes('車 おしっこ'), true);

  const aichiAccident = resolveBatch2FirstView('aichi', 'omorashi', '愛知県');
  assert.equal(aichiAccident?.mainTitle, '愛知の車のおもらしを、座席から洗浄');
  assert.equal(aichiAccident?.highlightLine1, '車のおもらし');

  const osakaTobacco = resolveBatch2FirstView('osaka', 'chuko-tabako', '大阪府');
  assert.equal(osakaTobacco?.mainTitle.includes('中古車タバコ臭'), true);

  for (const region of regions) {
    const copy = resolveBatch2FirstView(region.id, 'kuruma-nioitori', region.name);
    if (region.id === 'chiba') {
      assert.equal(copy, null);
      assert.equal(resolveBatch1FirstView('chiba', 'kuruma-nioitori', '千葉県')?.mainTitle.includes('車の匂い取り'), true);
      continue;
    }
    assert.equal(copy?.highlightLine1, '車の匂い取り', region.id);
    assert.equal(copy?.mainTitle.includes('車の匂い取り'), true, region.id);
    assert.equal(copy?.benefit.includes('スプレーではなく洗浄'), true, region.id);
  }

  assert.equal(resolveBatch2FirstView('chiba', 'ac-nioi', '千葉県'), null);
  assert.equal(resolveBatch2FirstView('osaka', 'interior-cleaning', '大阪府'), null);
  assert.equal(resolveBatch2FirstView('tokyo', 'oshikko', '東京都'), null);
  assert.equal(resolveBatch2FirstView('fukuoka', 'omorashi', '福岡県'), null);
  assert.equal(resolveBatch2FirstView('aichi', 'chuko-tabako', '愛知県'), null);
  assert.equal(resolveBatch2FirstView('osaka', 'seat-cleaning', '大阪府'), null);
  assert.equal(resolveBatch2FirstView('osaka', 'shanai-nioi', '大阪府'), null);
  assert.equal(resolveBatch2FirstView('osaka', 'car-ac-cleaning', '大阪府'), null);
  assert.equal(
    resolveBatch2FirstView('yamaguchi', 'kuruma-nioitori', '山口県西部')?.mainTitle.includes('山口県西部'),
    true,
  );
});

test('batch 2 first view has no unsupported rate and no deodorize-set price', () => {
  const pages: Array<[string, string, string]> = [
    ['osaka', 'ac-nioi', '大阪府'],
    ['okinawa', 'ac-nioi', '沖縄県'],
    ['gunma', 'car-ac-cleaning', '群馬県'],
    ['fukuoka', 'seat-cleaning', '福岡県'],
    ['okinawa', 'shanai-nioi', '沖縄県'],
    ['aichi', 'oshikko', '愛知県'],
    ['osaka', 'omorashi', '大阪府'],
    ['osaka', 'chuko-tabako', '大阪府'],
    ['hyogo', 'kuruma-nioitori', '兵庫県'],
  ];
  for (const [regionId, slug, regionName] of pages) {
    const copy = resolveBatch2FirstView(regionId, slug, regionName);
    assert.ok(copy, `${regionId}/${slug}`);
    const text = Object.values(copy).join('\n');
    assert.equal(text.includes('92%'), false, slug);
    assert.equal(text.includes('26,000'), false, slug);
    assert.equal(text.includes('70'), false, slug);
  }
});

test('batch 2 FAQs stay on the page keyword', () => {
  assert.equal(batch2ExtraFaqs('okinawa', 'ac-nioi')[0]?.q.includes('カビ臭い'), true);
  assert.equal(batch2ExtraFaqs('chiba', 'ac-nioi').length, 0);
  assert.equal(batch2ExtraFaqs('okinawa', 'shanai-nioi')[0]?.q.includes('車内の臭い'), true);
  assert.equal(batch2ExtraFaqs('fukuoka', 'seat-cleaning')[0]?.a.includes('18,000円'), true);
  assert.equal(batch2ExtraFaqs('osaka', 'chuko-tabako')[0]?.q.includes('中古車のタバコ臭'), true);
  assert.equal(batch2ExtraFaqs('osaka', 'chuko-tabako')[0]?.a.includes('70'), false);
  assert.equal(batch2ExtraFaqs('aichi', 'omorashi')[0]?.q.includes('おもらし'), true);
  assert.equal(batch2ExtraFaqs('osaka', 'oshikko')[0]?.q.includes('おしっこ'), true);
  assert.equal(batch2ExtraFaqs('fukuoka', 'omorashi').length, 0);
});

test('landing pages do not state an unsupported odor-removal success rate', () => {
  const extended = AIO_EXTENDED_FAQS.map((faq) => faq.a).join('\n');
  const prefecture = faqData.map((faq) => faq.a).join('\n');
  for (const text of [extended, prefecture]) {
    assert.equal(text.includes('70〜80'), false);
    assert.equal(text.includes('70-80'), false);
    assert.equal(text.includes('成功率'), false);
  }
});
