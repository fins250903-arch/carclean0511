import assert from 'node:assert/strict';
import test from 'node:test';
import { buildAioContentFaqs } from '../data/aioKeywordContent.ts';
import { filterIndexableRegions } from '../data/noindexRegions.ts';
import { regions } from '../data/regions.ts';
import { mentionsJapanesePlace } from './placeNames.ts';
import { buildArticleJsonLd } from './blogSeo.ts';
import { buildNationalJsonLd, buildNationalPageFaqs, NATIONAL_TOUYU_FAQ } from './nationalStructuredData.ts';
import { buildOperatorPostalAddress, ORGANIZATION_LOGO_URL } from './structuredDataConstants.ts';
import { OPERATOR, STORE_NAME, SITE_URL } from './site.ts';
import { generateJsonLd } from './seo.ts';

test('JSON-LD logo is the brand mark, and the representative photo stays on Person', () => {
  const national = buildNationalJsonLd();
  for (const type of ['Organization', 'LocalBusiness']) {
    const node = national.find((item) => item['@type'] === type);
    assert.equal(node?.logo, ORGANIZATION_LOGO_URL);
  }
  assert.equal(JSON.stringify(national).includes('representative_new'), false);

  const region = generateJsonLd('大阪府', '/regions/osaka/');
  const website = region.find((node) => node['@type'] === 'WebSite');
  assert.equal(website?.url, 'https://carinteriorcleaning.jp/aio/');
  const osakaPage = region.find((node) => node['@type'] === 'LocalBusiness');
  assert.equal(osakaPage?.url, 'https://carinteriorcleaning.jp/regions/osaka/');
  const logos = region.flatMap((node) => (typeof node.logo === 'string' ? [node.logo] : []));
  assert.equal(logos.length >= 2, true);
  assert.equal(logos.every((logo) => logo === ORGANIZATION_LOGO_URL), true);

  const person = region.find((node) => node['@type'] === 'Person');
  assert.equal(person?.image, 'https://carinteriorcleaning.jp/images/representative_new.webp');

  const business = region.find((node) => node['@type'] === 'LocalBusiness' && node.image);
  assert.equal(String(business?.image).includes('representative_new'), false);

  const article = buildArticleJsonLd({
    title: '施工事例',
    description: 'シート洗浄の事例です。',
    url: 'https://carinteriorcleaning.jp/blog/example/',
  });
  const publisher = article.publisher as { logo?: string };
  assert.equal(publisher.logo, ORGANIZATION_LOGO_URL);
});

test('national JSON-LD areaServed lists indexable prefectures and other fields omit place names', () => {
  const graph = buildNationalJsonLd();
  assert.deepEqual(
    graph.map((node) => node['@type']),
    ['Organization', 'LocalBusiness', 'WebSite', 'Service', 'FAQPage'],
  );

  const business = graph.find((node) => node['@type'] === 'LocalBusiness');
  assert.equal(business?.['@type'], 'LocalBusiness');
  assert.equal(business?.name, STORE_NAME);
  assert.equal(business?.url, 'https://carinteriorcleaning.jp/aio/');
  assert.equal(business?.['@id'], `${SITE_URL}/#localbusiness`);
  assert.equal(business?.telephone, '070-8428-0866');
  assert.deepEqual(business?.paymentAccepted, ['現金', 'クレジットカード']);
  assert.deepEqual(business?.address, buildOperatorPostalAddress());

  const region = generateJsonLd('大阪府', '/regions/osaka/');
  const regionBusiness = region.find((node) => node['@type'] === 'LocalBusiness');
  const regionOrg = region.find((node) => node['@type'] === 'Organization' && node.address);
  assert.deepEqual(business?.address, regionBusiness?.address);
  assert.deepEqual(business?.address, regionOrg?.address);
  assert.equal(business?.name, regionBusiness?.name);
  assert.equal(business?.telephone, regionBusiness?.telephone);
  assert.equal(business?.telephone, OPERATOR.telephone);

  const served = filterIndexableRegions(regions).map((region) => region.name);
  const area = business?.areaServed as { '@type': string; name: string }[];
  assert.deepEqual(
    area,
    served.map((name) => ({ '@type': 'AdministrativeArea', name })),
  );
  assert.equal(area.some((item) => item.name.includes('熊本')), false);
  assert.equal(area.length, served.length);
  assert.equal(area.length, 23);

  const withoutArea = JSON.parse(JSON.stringify(graph)) as Array<Record<string, unknown>>;
  const businessCopy = withoutArea.find((node) => node['@type'] === 'LocalBusiness');
  delete businessCopy?.areaServed;
  delete businessCopy?.address;
  const serviceCopy = withoutArea.find((node) => node['@type'] === 'Service');
  delete serviceCopy?.areaServed;
  const serialized = JSON.stringify(withoutArea);
  assert.equal(serialized.includes('AggregateRating'), false);
  assert.equal(serialized.includes('ratingValue'), false);
  assert.equal(serialized.includes('"Review"'), false);
  assert.equal(serialized.includes('AutoBodyShop'), false);
  assert.equal(serialized.includes('/blog/'), false);
  assert.equal(serialized.includes('"Country"'), false);
  assert.equal(mentionsJapanesePlace(serialized), false);
});

test('national Service JSON-LD states published prices, served areas, and travel-fee wording', () => {
  const graph = buildNationalJsonLd();
  const service = graph.find((node) => node['@type'] === 'Service' && node['@id'] === 'https://carinteriorcleaning.jp/aio/#service');
  assert.equal(service?.name, '地域密着の出張車内クリーニング');
  assert.equal(String(service?.description).includes('エリアにより出張費が発生する場合があります'), true);
  assert.equal(String(service?.description).includes('うんち'), true);

  const business = graph.find((node) => node['@type'] === 'LocalBusiness');
  assert.deepEqual(service?.areaServed, business?.areaServed);

  const catalog = service?.offers as {
    '@type': string;
    itemListElement: Array<{ price: string; itemOffered: { name: string } }>;
  };
  assert.equal(catalog['@type'], 'OfferCatalog');
  const prices = Object.fromEntries(catalog.itemListElement.map((item) => [item.itemOffered.name, item.price]));
  assert.equal(prices['洗浄1席'], '18000');
  assert.equal(prices['軽自動車クリーニング'], '24000');
  assert.equal(prices['普通車クリーニング'], '29000');
  assert.equal(prices['ミニバン・大型車クリーニング'], '38000');
  assert.equal(JSON.stringify(service).includes('出張費エリア無料'), false);
  assert.equal(JSON.stringify(service).includes('完全消臭'), false);
});

test('national FAQPage matches the visible /aio/ FAQ and owner facts', () => {
  const faqs = buildNationalPageFaqs();
  const questions = faqs.map((faq) => faq.q);
  assert.equal(new Set(questions).size, questions.length);

  const graph = JSON.parse(JSON.stringify(buildNationalJsonLd())) as Array<Record<string, unknown>>;
  const faqPages = graph.filter((node) => node['@type'] === 'FAQPage');
  assert.equal(faqPages.length, 1);

  const mainEntity = faqPages[0].mainEntity as Array<{
    '@type': string;
    name: string;
    acceptedAnswer: { '@type': string; text: string };
  }>;
  assert.deepEqual(
    mainEntity.map((item) => ({ q: item.name, a: item.acceptedAnswer.text })),
    faqs.map((faq) => ({ q: faq.q, a: faq.a })),
  );
  assert.equal(mainEntity.every((item) => item['@type'] === 'Question'), true);
  assert.equal(mainEntity.every((item) => item.acceptedAnswer['@type'] === 'Answer'), true);

  const visible = faqs.map((faq) => `${faq.q}\n${faq.a}`).join('\n');
  assert.equal(visible.includes('受付は365日24時間'), true);
  assert.equal(visible.includes('電話番号 070-8428-0866 とLINEは全国共通'), true);
  assert.equal(visible.includes('どの地域からでも同じ窓口'), true);
  assert.equal(
    visible.includes('外部電源持込可能（別途費用）、コンセントの無いところでも作業可能です'),
    true,
  );
  assert.equal(visible.includes('5,000円'), true);
  assert.equal(mentionsJapanesePlace(visible), false);

  const touyu = faqs.filter((faq) => faq.q === NATIONAL_TOUYU_FAQ.q);
  assert.equal(touyu.length, 1);
  assert.equal(touyu[0].a, NATIONAL_TOUYU_FAQ.a);
  assert.equal(touyu[0].a.includes('45'), false);
  assert.equal(touyu[0].a.includes('都府県'), false);
  assert.equal(touyu[0].a.includes('熊本'), false);
});

test('region FAQPage does not pick up nationwide-only FAQ items', () => {
  const graph = generateJsonLd('大阪府', '/regions/osaka/', undefined, 'car', {
    extraFaqs: buildAioContentFaqs('大阪府'),
  });
  const faqPage = graph.find((node) => node['@type'] === 'FAQPage');
  const mainEntity = faqPage?.mainEntity as Array<{ name: string; acceptedAnswer: { text: string } }>;
  const names = mainEntity.map((item) => item.name);
  assert.equal(names.includes('受付は何時でもできますか？'), false);
  assert.equal(names.includes('電話番号とLINEは、どの地域からでも同じですか？'), false);
  const hq = mainEntity.find((item) => item.name === '私の地域まで来てもらえますか？');
  assert.equal(
    hq?.acceptedAnswer.text,
    'はい。現地の専門プロのスタッフがご指定の駐車場へ出張対応します。出張費は原則無料です。',
  );
  assert.equal(hq?.acceptedAnswer.text.includes('岡山'), false);
  const org = graph.find((node) => node['@type'] === 'Organization' && node.address);
  const address = org?.address as { addressRegion?: string; addressLocality?: string };
  assert.equal(address.addressRegion, '岡山県');
  assert.equal(address.addressLocality, '岡山市南区');

  const bus = generateJsonLd('大阪府', '/regions/osaka-bus/', undefined, 'bus');
  const busFaq = bus.find((node) => node['@type'] === 'FAQPage');
  const busQuestions = busFaq?.mainEntity as Array<{ name: string; acceptedAnswer: { text: string } }>;
  const busHq = busQuestions.find((item) => item.name.includes('バスでも来て'));
  assert.equal(busHq?.name, 'どの地域のバスでも来てもらえますか？');
  assert.equal(
    busHq?.acceptedAnswer.text,
    'はい。現地の専門プロのスタッフが、掲載エリア内のバス車庫へ出張対応します。',
  );
  assert.equal(JSON.stringify(busFaq).includes('遠方'), false);

  const power = mainEntity.find((item) => item.name.includes('水道や電源'));
  assert.equal(
    power?.acceptedAnswer.text,
    '現場にコンセントがある場合はそちらを使えます。無い場合は外部電源の持込が可能です（別途費用）。コンセントの無いところでも作業可能です。',
  );
  assert.equal(power?.acceptedAnswer.text.includes('外部電源持込可能（別途費用）、'), false);
});
