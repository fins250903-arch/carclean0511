import assert from 'node:assert/strict';
import test from 'node:test';
import { resolveBatch1FirstView } from './adLpBatch1FirstView.ts';
import { resolveBatch2FirstView } from './adLpBatch2FirstView.ts';
import {
  batch3ExtraFaqs,
  osakaTruckFirstView,
  resolveBatch3FirstView,
} from './adLpBatch3FirstView.ts';

test('batch 3 matches the remaining ad keywords', () => {
  const osakaSmell = resolveBatch3FirstView('osaka', 'mold-odor', '大阪府');
  assert.equal(osakaSmell?.mainTitle, '大阪の車内の臭い｜原因を確認して洗浄します');
  assert.equal(osakaSmell?.subtitle, '大阪｜車内の臭い');
  assert.equal(osakaSmell?.highlightLine1, '車内の臭い');
  assert.equal(osakaSmell?.highlightLine2, '原因を確認して洗浄');
  assert.equal(osakaSmell?.footerText, '大阪の車内の臭いに出張します。');
  assert.equal(osakaSmell?.mainTitle.includes('オゾン'), false);
  assert.equal(resolveBatch3FirstView('osaka', 'shanai-nioi', '大阪府')?.mainTitle, '大阪の車内オゾン消臭｜洗って消します');
  const aichiSmell = resolveBatch3FirstView('aichi', 'shanai-nioi', '愛知県');
  assert.equal(aichiSmell?.mainTitle, '愛知の車内の臭い｜原因を確認して洗浄します');
  assert.equal(aichiSmell?.subtitle, '愛知｜車内の臭い');
  assert.equal(aichiSmell?.footerText, '愛知の車内の臭いに出張します。');
  assert.equal(aichiSmell?.mainTitle.includes('オゾン'), false);
  assert.equal(aichiSmell?.subtitle.includes('オゾン'), false);
  assert.equal(resolveBatch3FirstView('fukuoka', 'shanai-nioi', '福岡県')?.benefit.includes('オゾンだけでなく'), true);

  const acMold = resolveBatch3FirstView('osaka', 'evaporator-senjo', '大阪府');
  assert.equal(acMold?.mainTitle.includes('エアコンカビ臭い'), true);
  assert.equal(acMold?.subtitle.includes('車 エアコン カビ臭い'), true);

  assert.equal(
    resolveBatch3FirstView('osaka', 'chuko-kareisyu', '大阪府')?.highlightLine1,
    '中古車加齢臭',
  );
  assert.equal(
    resolveBatch3FirstView('osaka', 'seat-cleaning', '大阪府')?.mainTitle.includes('シート丸洗い業者'),
    true,
  );
  assert.equal(
    resolveBatch3FirstView('aichi', 'chuko-tabako', '愛知県')?.mainTitle.includes('中古車タバコ臭'),
    true,
  );
  assert.equal(resolveBatch3FirstView('aichi', 'pet-nioi', '愛知県')?.highlightLine1, '車のペット臭');
  assert.equal(resolveBatch3FirstView('fukuoka', 'omorashi', '福岡県')?.highlightLine1, '車のおもらし');
  assert.equal(resolveBatch3FirstView('fukuoka', 'kareisyu', '福岡県')?.subtitle.includes('車 加齢臭'), true);

  const truck = osakaTruckFirstView();
  assert.equal(truck.mainTitle, '大阪府の出張トラックキャビン清掃');
  assert.equal(truck.highlightLine1, 'トラックの臭い消し');
  assert.equal(truck.priceHookMain.includes('29,000'), true);
  assert.equal(truck.priceHookSub.includes('37,000'), true);
  assert.equal(truck.priceHookSub.includes('39,000'), true);
  assert.equal(truck.faq.a.includes('35,000'), false);
  assert.equal(`${truck.mainTitle}${truck.subtitle}${truck.benefit}`.includes('92%'), false);
});

test('batch 3 does not take pages already covered', () => {
  assert.equal(resolveBatch3FirstView('osaka', 'ac-nioi', '大阪府'), null);
  assert.equal(resolveBatch3FirstView('osaka', 'chuko-tabako', '大阪府'), null);
  assert.equal(resolveBatch3FirstView('fukuoka', 'seat-cleaning', '福岡県'), null);
  assert.equal(resolveBatch3FirstView('chiba', 'shanai-nioi', '千葉県'), null);
  assert.equal(resolveBatch3FirstView('okinawa', 'shanai-nioi', '沖縄県'), null);
  assert.equal(resolveBatch3FirstView('osaka', 'interior-cleaning', '大阪府'), null);
});

test('batch 3 FAQs stay on the keyword and do not invent a success rate', () => {
  assert.equal(batch3ExtraFaqs('osaka', 'mold-odor')[0]?.q.includes('オゾン消臭'), true);
  assert.equal(batch3ExtraFaqs('osaka', 'shanai-nioi')[0]?.q.includes('オゾン消臭'), true);
  assert.equal(batch3ExtraFaqs('fukuoka', 'shanai-nioi').length, 1);
  assert.equal(batch3ExtraFaqs('osaka', 'seat-cleaning')[0]?.a.includes('18,000円'), true);
  assert.equal(batch3ExtraFaqs('aichi', 'pet-nioi')[0]?.q.includes('ペット臭'), true);
  const joined = batch3ExtraFaqs('osaka', 'chuko-kareisyu')
    .concat(batch3ExtraFaqs('fukuoka', 'kareisyu'))
    .map((faq) => faq.a)
    .join('\n');
  assert.equal(joined.includes('70'), false);
  assert.equal(joined.includes('92%'), false);
});

/** Ad URL, live slug, region name. Live slug follows a 301 when one exists. */
const LOW_QS_PAGES: Array<[string, string, string]> = [
  ['osaka', 'odor-removal', '大阪府'],
  ['osaka', 'vomit-cleaning', '大阪府'],
  ['chiba', 'interior-cleaning', '千葉県'],
  ['osaka', 'shanai-shoshu', '大阪府'],
  ['aichi', 'interior-cleaning', '愛知県'],
  ['fukuoka', 'interior-cleaning', '福岡県'],
  ['aichi', 'kuruma-nioi-keshi', '愛知県'],
  ['chiba', 'kuruma-nioi-keshi', '千葉県'],
  ['osaka', 'ac-nioi', '大阪府'],
  ['fukuoka', 'kuruma-nioi-keshi', '福岡県'],
  ['osaka', 'kuruma-nioitori', '大阪府'],
  ['aichi', 'shanai-shoshu', '愛知県'],
  ['osaka', 'interior-cleaning', '大阪府'],
  ['tochigi', 'kuruma-nioi-keshi', '栃木県'],
  ['okinawa', 'shanai-shoshu', '沖縄県'],
  ['okinawa', 'car-ac-cleaning', '沖縄県'],
  ['fukuoka', 'seat-cleaning', '福岡県'],
  ['fukuoka', 'shanai-shoshu', '福岡県'],
  ['hyogo', 'kuruma-nioi-keshi', '兵庫県'],
  ['chiba', 'ac-nioi', '千葉県'],
  ['okinawa', 'ac-nioi', '沖縄県'],
  ['miyagi', 'kuruma-nioi-keshi', '宮城県'],
  ['miyagi', 'shanai-shoshu', '宮城県'],
  ['okinawa', 'kuruma-nioitori', '沖縄県'],
  ['aichi', 'ac-nioi', '愛知県'],
  ['fukuoka', 'ac-nioi', '福岡県'],
  ['okinawa', 'kuruma-nioi-keshi', '沖縄県'],
  ['okinawa', 'vomit-cleaning', '沖縄県'],
  ['tochigi', 'kuruma-nioitori', '栃木県'],
  ['fukuoka', 'car-ac-cleaning', '福岡県'],
  ['tochigi', 'interior-cleaning', '栃木県'],
  ['chiba', 'shanai-shoshu', '千葉県'],
  ['aichi', 'kuruma-nioitori', '愛知県'],
  ['chiba', 'kuruma-nioitori', '千葉県'],
  ['hyogo', 'vomit-cleaning', '兵庫県'],
  ['okinawa', 'shanai-nioi', '沖縄県'],
  ['chiba', 'vomit-cleaning', '千葉県'],
  ['aichi', 'oshikko', '愛知県'],
  ['fukuoka', 'kuruma-nioitori', '福岡県'],
  ['gunma', 'kuruma-nioitori', '群馬県'],
  ['osaka', 'oshikko', '大阪府'],
  ['miyagi', 'kuruma-nioitori', '宮城県'],
  ['gunma', 'car-ac-cleaning', '群馬県'],
  ['hyogo', 'kuruma-nioitori', '兵庫県'],
  ['hyogo', 'interior-cleaning', '兵庫県'],
  ['gunma', 'interior-cleaning', '群馬県'],
  ['osaka', 'chuko-tabako', '大阪府'],
  ['hyogo', 'shanai-shoshu', '兵庫県'],
  ['fukuoka', 'vomit-cleaning', '福岡県'],
  ['aichi', 'omorashi', '愛知県'],
  ['chiba', 'shanai-nioi', '千葉県'],
  ['gunma', 'ac-nioi', '群馬県'],
  ['gunma', 'shanai-shoshu', '群馬県'],
  ['osaka', 'omorashi', '大阪府'],
  ['osaka', 'evaporator-senjo', '大阪府'],
  ['osaka', 'chuko-kareisyu', '大阪府'],
  ['osaka', 'seat-cleaning', '大阪府'],
  ['osaka', 'mold-odor', '大阪府'],
  ['miyagi', 'interior-cleaning', '宮城県'],
  ['aichi', 'chuko-tabako', '愛知県'],
  ['aichi', 'vomit-cleaning', '愛知県'],
  ['aichi', 'pet-nioi', '愛知県'],
  ['aichi', 'shanai-nioi', '愛知県'],
  ['chiba', 'oshikko', '千葉県'],
  ['chiba', 'seat-cleaning', '千葉県'],
  ['fukuoka', 'chuko-tabako', '福岡県'],
  ['fukuoka', 'omorashi', '福岡県'],
  ['fukuoka', 'kareisyu', '福岡県'],
  ['fukuoka', 'shanai-nioi', '福岡県'],
  ['gunma', 'kyuto-cleaning', '群馬県'],
  ['miyagi', 'kyuto-cleaning', '宮城県'],
  ['tochigi', 'kyuto-cleaning', '栃木県'],
  ['tochigi', 'shanai-shoshu', '栃木県'],
];

test('every low-QS landing page from the keyword list has first-view copy', () => {
  for (const [regionId, slug, regionName] of LOW_QS_PAGES) {
    const copy =
      resolveBatch3FirstView(regionId, slug, regionName) ??
      resolveBatch2FirstView(regionId, slug, regionName) ??
      resolveBatch1FirstView(regionId, slug, regionName);
    assert.ok(copy, `${regionId}/${slug}`);
    assert.equal(copy.benefit.length > 0, true, `${regionId}/${slug}`);
  }
  assert.equal(osakaTruckFirstView().highlightLine1.includes('トラックの臭い消し'), true);
});
