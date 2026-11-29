import assert from 'node:assert/strict';
import test from 'node:test';
import { getAdLpIntentGuide } from './adLpIntentGuides.ts';
import { getAdLpQuickFacts } from './adLpQuickFacts.ts';
import {
  adsRegionLabel,
  batch1ExtraFaqs,
  chibaTruckFirstView,
  resolveBatch1FirstView,
} from './adLpBatch1FirstView.ts';
import { REGIONAL_FV_MAIN_TITLES } from './fvAdGroupCopy.ts';
import {
  CAR_PRICING,
  carFirstViewPriceClasses,
  carFirstViewPriceMain,
  firstViewPriceOmitsDeodorizeSet,
  yen,
} from './pricingConstants.ts';
import { generateRegionMetadata } from '../lib/seo.ts';

const REGIONS: Array<[string, string]> = [
  ['osaka', '大阪府'],
  ['aichi', '愛知県'],
  ['hyogo', '兵庫県'],
  ['fukuoka', '福岡県'],
  ['okinawa', '沖縄県'],
  ['miyagi', '宮城県'],
  ['tochigi', '栃木県'],
  ['gunma', '群馬県'],
  ['chiba', '千葉県'],
];

test('prefecture car headlines stay on the 出張車内清掃 rule', () => {
  assert.equal(REGIONAL_FV_MAIN_TITLES['大阪府'], '大阪の出張車内清掃｜最短即日・プロ洗浄');
  assert.equal(REGIONAL_FV_MAIN_TITLES['千葉県']?.startsWith('千葉の車内クリーニング'), true);
  for (const title of Object.values(REGIONAL_FV_MAIN_TITLES)) {
    assert.equal(title.includes('92%'), false, title);
  }
});

test('first-view prices use the approved ladder and hide the 26,000 yen set', () => {
  const main = carFirstViewPriceMain();
  const classes = carFirstViewPriceClasses();
  assert.equal(main, `座席1脚 税込${yen(CAR_PRICING.seatSingleBasic)}〜`);
  assert.equal(classes.includes(yen(CAR_PRICING.lightBasic)), true);
  assert.equal(classes.includes(yen(CAR_PRICING.regularBasic)), true);
  assert.equal(classes.includes(yen(CAR_PRICING.largeBasic)), true);
  assert.equal(main.includes('26,000'), false);
  assert.equal(classes.includes('26,000'), false);
  assert.equal(firstViewPriceOmitsDeodorizeSet(`消臭セット ${yen(CAR_PRICING.lightDeodorize)}〜`), true);
  assert.equal(firstViewPriceOmitsDeodorizeSet(`座席1脚 ${yen(CAR_PRICING.seatSingleBasic)}〜`), false);
});

test('truck meta prices match the cabin table', () => {
  const description = generateRegionMetadata('千葉県', '/regions/chiba-truck/', 'truck').description ?? '';
  assert.equal(description.includes('35,000円から'), false);
  assert.equal(description.includes('29,000円'), true);
  assert.equal(description.includes('37,000円'), true);
  assert.equal(description.includes('39,000円'), true);
  assert.equal(description.includes('トラックの臭い'), true);
});

test('batch 1 shared page types name the region and the keyword', () => {
  for (const [regionId, regionName] of REGIONS) {
    const label = adsRegionLabel(regionName);
    const smell = resolveBatch1FirstView(regionId, 'kuruma-nioi-keshi', regionName);
    assert.ok(smell, regionId);
    assert.equal(smell.mainTitle.includes(label), true, smell.mainTitle);
    assert.equal(smell.mainTitle.includes('車の匂い消し'), true, smell.mainTitle);
    assert.equal(smell.subtitle.includes('車の消臭'), true);
    assert.equal(smell.benefit.includes('車の匂い'), true);

    const cabin = resolveBatch1FirstView(regionId, 'shanai-shoshu', regionName);
    assert.ok(cabin);
    assert.equal(cabin.mainTitle.includes('車内消臭'), true);
    assert.equal(cabin.subtitle.includes('車内の臭い'), true);
    assert.equal(cabin.subcatch.includes('シートの臭い'), true);

    const interior = resolveBatch1FirstView(regionId, 'interior-cleaning', regionName);
    assert.ok(interior);
    assert.equal(interior.mainTitle.includes('車内クリーニング専門業者'), true);
    assert.equal(interior.highlightLine1.includes('車内清掃のプロ'), true);

    const vomitSlug = regionId === 'gunma' || regionId === 'miyagi' || regionId === 'tochigi'
      ? 'kyuto-cleaning'
      : 'vomit-cleaning';
    const vomit = resolveBatch1FirstView(regionId, vomitSlug, regionName);
    assert.ok(vomit, vomitSlug);
    assert.equal(vomit.mainTitle.includes('車内嘔吐清掃'), true, vomit.mainTitle);
    assert.equal(vomit.subtitle.includes('吐いた'), true);
    assert.equal(vomit.benefit.length > 0, true);
  }

  const osakaSmell = resolveBatch1FirstView('osaka', 'odor-removal', '大阪府');
  assert.equal(osakaSmell?.mainTitle, '大阪で車の匂い消しなら、洗って消します');
  const osakaVomit = resolveBatch1FirstView('osaka', 'vomit-cleaning', '大阪府');
  assert.equal(osakaVomit?.mainTitle.includes('大阪の車内嘔吐清掃'), true);
  assert.equal(resolveBatch1FirstView('tokyo', 'vomit-cleaning', '東京都'), null);
  assert.equal(resolveBatch1FirstView('osaka', 'ac-nioi', '大阪府'), null);
  assert.equal(resolveBatch1FirstView('osaka', 'kuruma-nioitori', '大阪府'), null);
});

test('Chiba pages match their own keywords and unko is not the urine page', () => {
  const nioitori = resolveBatch1FirstView('chiba', 'kuruma-nioitori', '千葉県');
  assert.equal(nioitori?.mainTitle.includes('車の匂い取り'), true);
  const urine = resolveBatch1FirstView('chiba', 'oshikko', '千葉県');
  assert.equal(urine?.mainTitle.includes('おしっこ'), true);
  assert.equal(urine?.mainTitle.includes('おもらし'), true);
  assert.equal(urine?.subtitle.includes('お漏らし'), true);
  const seat = resolveBatch1FirstView('chiba', 'seat-cleaning', '千葉県');
  assert.equal(seat?.mainTitle.includes('シート'), true);
  assert.equal(seat?.mainTitle.includes('丸洗い'), true);
  const unko = resolveBatch1FirstView('chiba', 'unko', '千葉県');
  assert.equal(unko?.mainTitle.includes('うんち'), true);
  assert.equal(unko?.mainTitle.includes('おしっこ'), false);
  const ac = resolveBatch1FirstView('chiba', 'ac-nioi', '千葉県');
  assert.equal(ac?.mainTitle.includes('エアコン臭い'), true);
  const flood = resolveBatch1FirstView('chiba', 'shanai-nioi', '千葉県');
  assert.equal(flood?.mainTitle.includes('水没'), true);
  assert.equal(flood?.mainTitle.includes('冠水'), true);
  assert.equal(resolveBatch1FirstView('osaka', 'shanai-nioi', '大阪府'), null);

  const guide = getAdLpIntentGuide('unko');
  assert.equal(guide?.title.includes('うんち'), true);
  assert.equal(guide?.title.includes('おしっこ'), false);
  const facts = getAdLpQuickFacts('unko');
  assert.equal(facts?.intentLabel.includes('うんち'), true);
  assert.equal(facts?.intentLabel.includes('おしっこ'), false);

  assert.equal(batch1ExtraFaqs('chiba', 'shanai-nioi')[0]?.q.includes('水没'), true);
  assert.equal(batch1ExtraFaqs('osaka', 'shanai-nioi').length, 0);
});

test('Chiba truck first view keeps the truck h1 and the cabin prices', () => {
  const truck = chibaTruckFirstView();
  assert.equal(truck.mainTitle, '千葉県の出張トラックキャビン清掃');
  assert.equal(truck.subtitle.includes('トラックの臭い'), true);
  assert.equal(truck.priceHookMain.includes('29,000円'), true);
  assert.equal(truck.priceHookSub.includes('37,000円'), true);
  assert.equal(truck.priceHookSub.includes('39,000円'), true);
  assert.equal(`${truck.priceHookMain}${truck.priceHookSub}`.includes('35,000'), false);
  assert.equal(truck.faq.a.includes('29,000円'), true);
});
