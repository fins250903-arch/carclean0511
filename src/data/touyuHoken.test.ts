import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { filterIndexableRegions, isNoindexRegionPathname } from './noindexRegions.ts';
import { regions } from './regions.ts';
import {
  DEALER_FAQ_ANSWER,
  DEALER_FAQ_QUESTION,
  DEALER_NOTE_BODY,
  DEALER_NOTE_TITLE,
  INSURANCE_ONLY_SENTENCE,
  TOUYU_BENEFITS,
  TOUYU_GROUPS,
  TOUYU_HOURS_ANSWER,
  TOUYU_PREFECTURES,
  TOUYU_SHARED_FAQS,
  TOUYU_STEP_LEAD,
  getTouyuPrefecture,
  hasPrefectureTop,
  touyuFaqsFor,
  touyuFv,
  TOUYU_ISLAND_NOTES,
  touyuGallery,
  touyuHokenPath,
  touyuHubFaqs,
  touyuIslandNote,
  touyuNeighbors,
} from './touyuHoken.ts';
import { buildTouyuHokenHubJsonLd, buildTouyuHokenJsonLd } from '../lib/touyuHokenSchema.ts';
import { FOOTER_HQ_SENTENCE } from '../lib/site.ts';

const FORBIDDEN = [
  '円',
  '料金表',
  '駐車場',
  '水道',
  '機械式',
  'ドアを全開',
  '92%',
  '満足度',
  '口コミ',
  'insbs',
  '北海道',
  '沖縄',
  'priceRange',
  'offers',
  '写真を送',
  '写真で',
];

test('benefits stay three facts and do not mention a work space', () => {
  assert.equal(TOUYU_BENEFITS.length, 3);
  assert.deepEqual(
    TOUYU_BENEFITS.map((item) => [item.title, item.body]),
    [
      ['においと汚れ残し 無し', '徹底洗浄して、一部部品交換します。ニオイ、シミ汚れ残りはありません。'],
      ['代車と入替', '代車と入替で、ふだんの移動はそのままです。'],
      ['保険会社へ申請します', '保険会社へ出す見積書・写真・報告書を用意して申請します。'],
    ],
  );
  const text = TOUYU_BENEFITS.map((item) => `${item.title}${item.body}`).join('\n');
  assert.equal(text.includes('作業スペース'), false);
  assert.equal(text.includes('駐車場'), false);
  assert.equal(text.includes('残しにくく'), false);
  assert.equal(text.includes('保険会社へ出す書類'), false);
  assert.equal(text.includes('日数'), false);
});

test('dealer comparison stays one shared FAQ and a short note, without a new claim', () => {
  const faq = TOUYU_SHARED_FAQS.find((item) => item.q === DEALER_FAQ_QUESTION);
  assert.ok(faq);
  assert.equal(faq.a, DEALER_FAQ_ANSWER);
  assert.equal(DEALER_FAQ_ANSWER.includes('そのお車は床下の洗浄が簡易的で、'), true);
  assert.equal(DEALER_FAQ_ANSWER.includes('床下の洗浄は簡易的で、'), false);
  assert.equal(DEALER_FAQ_ANSWER.includes('<'), false);
  const joined = `${DEALER_FAQ_QUESTION}\n${DEALER_FAQ_ANSWER}\n${DEALER_NOTE_TITLE}\n${DEALER_NOTE_BODY}`;
  for (const word of ['ベタつ', '写真を送', '写真で', '保証', '知らない', 'においゼロ', '北海道', '沖縄', '到着', '円']) {
    assert.equal(joined.includes(word), false, word);
  }
  const osaka = getTouyuPrefecture('osaka');
  assert.ok(osaka);
  const visible = touyuFaqsFor(osaka);
  assert.equal(visible.some((item) => item.q === DEALER_FAQ_QUESTION && item.a === DEALER_FAQ_ANSWER), true);
  const graph = buildTouyuHokenJsonLd(osaka);
  const faqPage = graph.find((node) => node['@type'] === 'FAQPage');
  const entities = faqPage?.mainEntity as { name: string; acceptedAnswer: { text: string } }[];
  const match = entities.find((entity) => entity.name === DEALER_FAQ_QUESTION);
  assert.equal(match?.acceptedAnswer.text, DEALER_FAQ_ANSWER);
  assert.equal(match?.acceptedAnswer.text.includes('<span'), false);
  const lp = readFileSync(new URL('../components/touyu/TouyuHokenLp.astro', import.meta.url), 'utf8');
  assert.equal(lp.includes('nowrap-phrase'), true);
  assert.equal(lp.includes('DEALER_NOTE_TITLE'), true);
  assert.equal(lp.includes('DEALER_NOTE_BODY'), true);
});

test('45 prefectures, without Hokkaido or Okinawa', () => {
  assert.equal(TOUYU_PREFECTURES.length, 45);
  const ids = TOUYU_PREFECTURES.map((prefecture) => prefecture.id);
  assert.equal(new Set(ids).size, 45);
  assert.equal(ids.includes('hokkaido'), false);
  assert.equal(ids.includes('okinawa'), false);
  assert.equal(getTouyuPrefecture('hokkaido'), undefined);
  assert.equal(getTouyuPrefecture('okinawa'), undefined);
  const grouped = TOUYU_GROUPS.reduce(
    (sum, group) => sum + TOUYU_PREFECTURES.filter((item) => item.group === group.id).length,
    0,
  );
  assert.equal(grouped, 45);
});

test('titles, headings, descriptions, leads, and pickup lines differ by prefecture', () => {
  const fields = ['title', 'h1', 'description', 'lead', 'pickup'] as const;
  for (const field of fields) {
    const values = TOUYU_PREFECTURES.map((prefecture) => prefecture[field]);
    assert.equal(new Set(values).size, 45, field);
  }
  for (const prefecture of TOUYU_PREFECTURES) {
    assert.notEqual(prefecture.title, prefecture.h1);
    assert.equal(prefecture.h1.includes('車両保険を使って、灯油こぼし対応'), true, prefecture.id);
    assert.equal(/[市区町村]/.test(prefecture.h1), false, prefecture.id);
    assert.equal(/[市区町村]/.test(prefecture.title), false, prefecture.id);
    assert.equal(/[市区町村]/.test(prefecture.description), false, prefecture.id);
    assert.equal(prefecture.title.includes('車両保険'), true, prefecture.id);
    assert.equal(prefecture.pickup.includes('全域'), true, prefecture.id);
    assert.equal(prefecture.description.includes('お預かりしません'), false, prefecture.id);
    assert.equal(prefecture.h1.includes('車両保険を使って'), true, prefecture.id);
    assert.equal(prefecture.lead.includes('ご依頼に限り'), false, prefecture.id);
    assert.equal(prefecture.lead.includes('ご依頼だけ'), false, prefecture.id);
    assert.equal(prefecture.lead.includes('お預かりしません'), false, prefecture.id);
    assert.equal(prefecture.cities.length, 3);
    for (const city of prefecture.cities) {
      assert.equal(prefecture.lead.includes(city), true, `${prefecture.id} lead ${city}`);
    }
    const blob = [
      prefecture.title,
      prefecture.h1,
      prefecture.description,
      prefecture.lead,
      prefecture.pickup,
      ...prefecture.faqs.flatMap((item) => [item.q, item.a]),
    ].join('\n');
    for (const word of FORBIDDEN) {
      assert.equal(blob.includes(word), false, `${prefecture.id} ${word}`);
    }
  }
});

test('each page links 4 to 6 real neighbors and has one local FAQ', () => {
  const questions = new Set<string>();
  const answers = new Set<string>();
  for (const prefecture of TOUYU_PREFECTURES) {
    assert.ok(prefecture.neighbors.length >= 4 && prefecture.neighbors.length <= 6, prefecture.id);
    assert.equal(prefecture.neighbors.includes(prefecture.id), false);
    const neighbors = touyuNeighbors(prefecture);
    assert.equal(neighbors.length, prefecture.neighbors.length);
    assert.equal(prefecture.faqs.length, 1);
    assert.equal(prefecture.faqs.some((item) => item.q.includes('預かりに含まれ')), false, prefecture.id);
    assert.equal(prefecture.faqs.some((item) => item.q.includes('預かりに入り')), false, prefecture.id);
    for (const item of prefecture.faqs) {
      assert.equal(questions.has(item.q), false, item.q);
      assert.equal(answers.has(item.a), false, prefecture.id);
      questions.add(item.q);
      answers.add(item.a);
    }
    const visible = touyuFaqsFor(prefecture);
    const island = touyuIslandNote(prefecture.id);
    assert.equal(visible.length, TOUYU_SHARED_FAQS.length + prefecture.faqs.length + (island ? 1 : 0));
    assert.equal(new Set(visible.map((item) => item.q)).size, visible.length);
  }
});

test('JSON-LD is self-canonical in spirit and has no price or address', () => {
  for (const prefecture of TOUYU_PREFECTURES) {
    const graph = buildTouyuHokenJsonLd(prefecture);
    const serialized = JSON.stringify(graph);
    assert.equal(serialized.includes('作業スペース'), false);
    assert.equal(serialized.includes('残しにくく'), false);
    assert.equal(serialized.includes('保険会社へ出す書類'), false);
    assert.equal(serialized.includes('保険会社への申請の書類や連絡は、すべて代行いたします。'), true);
    assert.equal(serialized.includes('車両保険を使う前に、何を確認すればよいですか？'), true);
    assert.equal(serialized.includes('車両保険での対象になるか、等級が下がるか、免責があるかを、ご加入の保険会社か代理店に確認してください。'), true);
    assert.equal(serialized.includes('保険会社に見せる見積書や写真は用意できますか？'), false);
    assert.equal(serialized.includes('どこを確認すればよいですか？'), false);
    assert.equal(serialized.includes('作業時間はどれくらいですか？'), false);
    assert.equal(serialized.includes('補償が認められることはお約束できません'), false);
    assert.equal(serialized.includes('車両保険が使えない場合も、お預かりできますか'), false);
    assert.equal(serialized.includes('お預かりしません'), false);
    assert.equal(serialized.includes('所要時間は染み方で変わるため、このページには書いていません'), false);
    assert.equal(serialized.includes('預かりに含まれますか'), false);
    assert.equal(serialized.includes('堺市と東大阪市は、大阪市の預かりに含まれますか？'), false);
    assert.equal(serialized.includes('時間の目安はこのページには載せていません'), false);
    assert.equal(serialized.includes('写真を送'), false);
    assert.equal(serialized.includes('写真で'), false);
    assert.equal(serialized.includes('駐車場'), false);
    assert.equal(serialized.includes('priceRange'), false);
    assert.equal(serialized.includes('"offers"'), false);
    assert.equal(serialized.includes('GeoCoordinates'), false);
    assert.equal(serialized.includes('streetAddress'), false);
    assert.equal(serialized.includes('postalCode'), false);
    assert.equal(serialized.includes('latitude'), false);
    const service = graph.find((node) => node['@type'] === 'Service');
    const area = service?.areaServed as { name?: string };
    assert.equal(area.name, prefecture.name);
    const provider = service?.provider as { '@id'?: string };
    assert.equal(provider['@id'], 'https://carinteriorcleaning.jp/#organization');
    const faq = graph.find((node) => node['@type'] === 'FAQPage');
    const entities = faq?.mainEntity as { name: string; acceptedAnswer: { text: string } }[];
    const visible = touyuFaqsFor(prefecture);
    assert.equal(entities.length, visible.length);
    entities.forEach((entity, index) => {
      assert.equal(entity.name, visible[index].q);
      assert.equal(entity.acceptedAnswer.text, visible[index].a);
    });
    const howTo = graph.find((node) => node['@type'] === 'HowTo');
    assert.equal(howTo?.name, `${prefecture.name}で工程目安`);
    assert.equal(howTo?.description, TOUYU_STEP_LEAD);
    assert.equal(serialized.includes('お預かりからお返しまで、工程はいくつですか？'), false);
    assert.equal(serialized.includes('仕上がりを一緒に確認し'), false);
    assert.equal(serialized.includes(INSURANCE_ONLY_SENTENCE), true);
    assert.equal(serialized.includes(TOUYU_HOURS_ANSWER), true);
    assert.equal(serialized.includes('到着'), false);
    assert.equal(serialized.includes('円'), false);
    const crumbs = graph.find((node) => node['@type'] === 'BreadcrumbList');
    const crumbNames = (crumbs?.itemListElement as { name: string }[]).map((item) => item.name);
    assert.deepEqual(crumbNames, ['車内清掃', '灯油こぼしのお預かり', prefecture.name]);
    assert.equal(serialized.includes('仕上がりを確認し、お車をお返しします。'), true);
    assert.equal(String(howTo?.description).includes('等級'), false);
    const steps = howTo?.step as { position: number; text: string }[];
    assert.equal(steps.length, 6);
    assert.equal(steps[0].position, 1);
    assert.equal(serialized.includes(touyuHokenPath(prefecture.id).replace(/\/$/, '')), true);
  }
});

test('bridge islands are named only where the road connection is certain', () => {
  const allowed = new Set([
    '淡路島',
    '天草',
    '周防大島',
    '角島',
    '倉橋島',
    '江田島',
    '向島',
    '因島',
    '生口島',
    '大島',
    '伯方島',
    '大三島',
    '平戸島',
    '生月島',
    '志賀島',
    '長島',
    '江島',
    '大毛島',
  ]);
  const ferryOnly = ['佐渡', '隠岐', '小豆島', '宮島', '桜島', '屋久島', '種子島', '奄美', '五島', '対馬', '壱岐', '直島'];
  assert.equal(touyuIslandNote('hyogo')?.namedIslands.includes('淡路島'), true);
  assert.equal(touyuIslandNote('kumamoto')?.namedIslands.includes('天草'), true);
  assert.equal(touyuIslandNote('yamaguchi')?.line.includes('山口県'), true);
  const yamaguchi = getTouyuPrefecture('yamaguchi');
  assert.equal(yamaguchi?.pickup.includes('山口県全域'), true);
  assert.equal(yamaguchi?.pickup.includes('西部'), false);
  for (const [id, note] of Object.entries(TOUYU_ISLAND_NOTES)) {
    assert.equal(getTouyuPrefecture(id) !== undefined, true, id);
    assert.equal(note.faq.a, note.line, id);
    assert.equal(note.line.includes('橋'), true, id);
    assert.equal(note.line.includes('船'), true, id);
    for (const island of note.namedIslands) assert.equal(allowed.has(island), true, island);
    for (const blocked of ferryOnly) assert.equal(note.line.includes(blocked), false, `${id} ${blocked}`);
    assert.equal(/当新田|〒|工場の住所/.test(note.line), false, id);
  }
});

test('neighboring prefectures do not share a first-view photo and crop', () => {
  const firstPhotos = new Set<string>();
  const sequences = new Set<string>();
  for (const prefecture of TOUYU_PREFECTURES) {
    const fv = touyuFv(prefecture);
    assert.equal(fv.src.includes('stain'), false, prefecture.id);
    assert.equal(fv.src.includes('peel'), false, prefecture.id);
    assert.equal(fv.alt.includes(prefecture.name), true);
    firstPhotos.add(fv.photoId);
    const gallery = touyuGallery(prefecture);
    sequences.add(gallery.map((photo) => photo.src).join('|'));
    assert.equal(gallery.some((photo) => photo.src.includes('peel') || photo.src.includes('stain')), false);
    for (const neighbor of touyuNeighbors(prefecture)) {
      const other = touyuFv(neighbor);
      assert.notEqual(`${fv.photoId}:${fv.cropId}`, `${other.photoId}:${other.cropId}`, prefecture.id);
    }
  }
  assert.ok(firstPhotos.size >= 4);
  assert.ok(sequences.size >= 6);
});

test('kerosene page templates do not ask visitors to send a photo', () => {
  const root = new URL('../components/touyu/', import.meta.url);
  for (const name of ['TouyuButtons.astro', 'TouyuHokenLp.astro', 'TouyuPageEnd.astro']) {
    const source = readFileSync(new URL(name, root), 'utf8');
    assert.equal(source.includes('写真を送'), false, name);
    assert.equal(source.includes('写真で'), false, name);
  }
  const pageEnd = readFileSync(new URL('TouyuPageEnd.astro', root), 'utf8');
  for (const line of ['ご相談受付中', '電話・LINE・フォームでご相談ください。', 'においの強さ', '灯油こぼしの量', '保険申請対応します', 'TOUYU_HOURS_ANSWER']) {
    assert.equal(pageEnd.includes(line), true, line);
  }
  assert.equal(TOUYU_HOURS_ANSWER, '受付は365日24時間です。');
  assert.equal(pageEnd.includes('到着'), false);
  const footer = readFileSync(new URL('../components/SiteFooter.astro', import.meta.url), 'utf8');
  const noteAt = footer.indexOf('{note &&');
  const hqAt = footer.lastIndexOf('{FOOTER_HQ_SENTENCE}');
  assert.ok(noteAt !== -1 && hqAt > noteAt);
  assert.equal(footer.includes('note ??'), false);
  assert.equal(FOOTER_HQ_SENTENCE, '本部は岡山、各地域へは現地の専門プロのスタッフが出張対応しています。');
  assert.equal(pageEnd.includes('当方で対応申請します'), false);
  assert.equal(pageEnd.includes('費用は状況で変わります'), false);
  assert.equal(pageEnd.includes('代車と入替'), false);
  const shared = TOUYU_SHARED_FAQS.map((item) => `${item.q}\n${item.a}`).join('\n');
  assert.equal(shared.includes('写真を送'), false);
  assert.equal(shared.includes('写真で'), false);
  assert.equal(shared.includes('作業スペース'), false);
});

test('hub JSON-LD lists 45 prefectures and matches the shared FAQ, with no price', () => {
  const graph = buildTouyuHokenHubJsonLd();
  const serialized = JSON.stringify(graph);
  assert.equal(serialized.includes('円'), false);
  assert.equal(serialized.includes('"offers"'), false);
  assert.equal(serialized.includes('priceRange'), false);
  assert.equal(serialized.includes('到着'), false);
  assert.equal(serialized.includes(INSURANCE_ONLY_SENTENCE), true);
  assert.equal(serialized.includes(TOUYU_HOURS_ANSWER), true);

  const service = graph.find((node) => node['@type'] === 'Service');
  const areas = service?.areaServed as { '@type': string; name: string }[];
  assert.deepEqual(
    areas,
    TOUYU_PREFECTURES.map((prefecture) => ({ '@type': 'AdministrativeArea', name: prefecture.name })),
  );
  assert.equal((service?.provider as { '@id': string })['@id'], 'https://carinteriorcleaning.jp/#organization');
  assert.equal(areas.some((area) => area.name === '北海道' || area.name === '沖縄県'), false);

  const faq = graph.find((node) => node['@type'] === 'FAQPage');
  const entities = faq?.mainEntity as { name: string; acceptedAnswer: { text: string } }[];
  const visible = touyuHubFaqs();
  assert.deepEqual(
    entities.map((entity) => ({ q: entity.name, a: entity.acceptedAnswer.text })),
    visible.map((item) => ({ q: item.q, a: item.a })),
  );

  const list = graph.find((node) => node['@type'] === 'ItemList');
  const items = list?.itemListElement as { position: number; name: string; url: string }[];
  assert.equal(items.length, 45);
  items.forEach((item, index) => {
    assert.equal(item.position, index + 1);
    assert.equal(item.name, TOUYU_PREFECTURES[index].name);
    assert.equal(item.url, `https://carinteriorcleaning.jp${touyuHokenPath(TOUYU_PREFECTURES[index].id)}`);
  });

  const crumbs = graph.find((node) => node['@type'] === 'BreadcrumbList');
  const crumbNames = (crumbs?.itemListElement as { name: string }[]).map((item) => item.name);
  assert.deepEqual(crumbNames, ['車内清掃', '灯油こぼしのお預かり']);
});

test('indexable region tops that also have a touyu page are 22', () => {
  const ids = filterIndexableRegions(regions)
    .filter((region) => getTouyuPrefecture(region.id))
    .map((region) => region.id);
  assert.equal(ids.length, 22);
  assert.equal(ids.includes('kumamoto'), false);
  assert.equal(ids.includes('okinawa'), false);
  assert.equal(ids.includes('osaka'), true);
});

test('Kumamoto kerosene page stays indexable while the Kumamoto top stays hidden', () => {
  assert.equal(isNoindexRegionPathname('/regions/kumamoto/'), true);
  assert.equal(isNoindexRegionPathname('/regions/kumamoto/touyu-kobosi/'), true);
  assert.equal(isNoindexRegionPathname('/regions/kumamoto/touyu-hoken/'), false);
  assert.equal(isNoindexRegionPathname('https://carinteriorcleaning.jp/regions/kumamoto/touyu-hoken/'), false);
  assert.equal(hasPrefectureTop('kumamoto'), true);
  assert.equal(hasPrefectureTop('aomori'), false);
});
