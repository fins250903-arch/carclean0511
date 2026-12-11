import {
  FOCUS_REGION_IDS,
  areaPagePath,
  areaRedirectTarget,
  isKeptArea,
} from '../data/consolidationPolicy.ts';
import { filterIndexableRegions } from '../data/noindexRegions.ts';
import {
  BUS_TWO_SEAT_FROM,
  CAR_PRICING,
  isTravelFeeExtra,
  TRAVEL_FEE_EXTRA_NOTE,
  TRUCK_PRICING,
  yen,
} from '../data/pricingConstants.ts';
import { osakaSubRegions } from '../data/regionCustomization.ts';
import { getRegionSubareas } from '../data/regionSubareas.ts';
import { regions } from '../data/regions.ts';
import {
  INSURANCE_ONLY_SENTENCE,
  TOUYU_HOKEN_HUB_PATH,
  TOUYU_PREFECTURES,
  touyuHokenPath,
} from '../data/touyuHoken.ts';
import { regionPath } from './niche.ts';
import {
  isIncludedInSitemap,
  loadRedirectSources,
} from './sitemapPolicy.ts';
import {
  buildServiceAreaLabel,
  canonicalUrl,
  INSTAGRAM_URL,
  LINE_URL,
  HQ_FIELD_SENTENCE,
  OPERATOR,
  PAYMENT_FLOW_SENTENCE,
  STORE_NAME,
  TEL,
} from './site.ts';

/**
 * Owner wording on /aio/ (nationalStructuredData.ts).
 * Region pages use the same sentence with a period instead of this comma.
 */
const NATIONAL_POWER_WORDING =
  '外部電源持込可能（別途費用）、コンセントの無いところでも作業可能です';

/** Visible option row in Pricing.astro. Same amount as the national FAQ. */
const POWER_BRING_IN_FEE = 5_000;

function mdLink(label: string, href: string, detail?: string): string {
  const url = href.startsWith('http') || href.startsWith('tel:') ? href : canonicalUrl(href);
  return detail ? `- [${label}](${url}): ${detail}` : `- [${label}](${url})`;
}

/** Surcharge prefectures that also have an indexable region page. */
function travelFeeExtraNames(): string[] {
  return filterIndexableRegions(regions)
    .filter((region) => isTravelFeeExtra(region.name))
    .map((region) => region.name);
}

function areaSection(): string[] {
  const lines: string[] = ['## 都道府県別のページ', ''];
  for (const region of filterIndexableRegions(regions)) {
    const area = buildServiceAreaLabel(region.name);
    lines.push(`### ${region.name}`);
    lines.push(
      mdLink(
        `${region.name}の出張車内清掃`,
        regionPath(region.id, 'car'),
        `乗用車のシート洗浄・嘔吐消臭。${area}`,
      ),
    );
    lines.push(
      mdLink(`${region.name}の出張トラックキャビン清掃`, regionPath(region.id, 'truck')),
    );
    lines.push(
      mdLink(`${region.name}の出張バス車内清掃`, regionPath(region.id, 'bus')),
    );
    lines.push('');
  }
  return lines;
}

export type KeptCityPage = {
  name: string;
  regionName: string;
  path: string;
};

type AreaRecord = { id: string; displayName: string };

function areaRecords(regionId: string): readonly AreaRecord[] {
  if (regionId === 'osaka') return osakaSubRegions;
  return getRegionSubareas(regionId);
}

/**
 * Car city/area pages kept after the Osaka, Hyogo, Fukuoka, and Miyagi
 * consolidation. Truck and bus variants redirect, so they are omitted.
 * Miyagi has no area pages. Each row is generated (not a 301), indexable,
 * in the sitemap, and self-canonical: area templates set canonical to this path.
 */
export function listKeptCityPages(
  redirectSources: Set<string> = loadRedirectSources(),
): KeptCityPage[] {
  const pages: KeptCityPage[] = [];

  for (const regionId of FOCUS_REGION_IDS) {
    const regionName = regions.find((region) => region.id === regionId)?.name;
    if (!regionName) continue;

    for (const area of areaRecords(regionId)) {
      if (!isKeptArea(regionId, area.id)) continue;
      if (areaRedirectTarget(regionId, area.id, 'car') !== null) continue;

      const path = areaPagePath(regionId, area.id, 'car');
      if (!isIncludedInSitemap(canonicalUrl(path), redirectSources)) continue;

      pages.push({ name: area.displayName, regionName, path });
    }
  }

  return pages;
}

/**
 * Factory custody when the customer uses 車両保険.
 * Separate from the on-site kerosene wash priced above (1席 30,000円).
 * URLs come from TOUYU_PREFECTURES, including the indexable Kumamoto page.
 */
function touyuInsuranceSection(): string[] {
  const lines = [
    '## 灯油こぼし（車両保険・工場お預かり）',
    '',
    `出張の灯油洗浄（1席${yen(CAR_PRICING.kerosenePerSeat)}）とは別です。${INSURANCE_ONLY_SENTENCE}`,
    '',
    mdLink('灯油こぼしのお預かり', TOUYU_HOKEN_HUB_PATH),
  ];
  for (const prefecture of TOUYU_PREFECTURES) {
    lines.push(
      mdLink(
        `${prefecture.name}の灯油こぼし（車両保険・工場お預かり）`,
        touyuHokenPath(prefecture.id),
      ),
    );
  }
  lines.push('');
  return lines;
}

/**
 * Shiga is outside the Osaka/Hyogo/Fukuoka/Miyagi consolidation.
 * Link the prefecture page and Otsu only when that HTML is still generated.
 */
function shigaHighlightPages(redirectSources: Set<string>): KeptCityPage[] {
  const pages: KeptCityPage[] = [];
  const prefecturePath = regionPath('shiga', 'car');
  if (isIncludedInSitemap(canonicalUrl(prefecturePath), redirectSources)) {
    pages.push({ name: '滋賀県', regionName: '滋賀県', path: prefecturePath });
  }

  const otsu = getRegionSubareas('shiga').find((area) => area.id === 'otsu');
  if (!otsu || areaRedirectTarget('shiga', otsu.id, 'car') !== null) return pages;

  const path = areaPagePath('shiga', otsu.id, 'car');
  if (!isIncludedInSitemap(canonicalUrl(path), redirectSources)) return pages;
  pages.push({ name: otsu.displayName, regionName: '滋賀県', path });
  return pages;
}

function citySection(): string[] {
  const redirectSources = loadRedirectSources();
  const pages = [...listKeptCityPages(redirectSources), ...shigaHighlightPages(redirectSources)];
  if (pages.length === 0) return [];

  const lines = ['## 主な市区ページ', ''];
  for (const page of pages) {
    lines.push(mdLink(`${page.name}の出張車内清掃`, page.path, page.regionName));
  }
  lines.push('');
  return lines;
}

/**
 * llmstxt.org document for the static site.
 * Facts come from published page copy and the data those pages render.
 */
export function buildLlmsTxt(): string {
  const seat = yen(CAR_PRICING.seatSingleBasic);
  const lines = [
    `# ${STORE_NAME}`,
    '',
    '> 地域密着の出張車内クリーニングです。嘔吐、臭い、シミ、ペットの毛、食べこぼしを、ご指定の駐車場で洗浄・消臭します。',
    '',
    'ご指定の駐車場へ伺い、シートと床を洗って、嘔吐・灯油・ペットの毛・食べこぼし・臭いの原因を吸い上げます。料金と作業時間については、電話・LINE・フォームでご相談ください。車を店舗へ持ち込まず、その場で作業します。乗用車のほか、トラックのキャビン、観光バス・送迎バス・マイクロバスの車内にも出張します。',
    '',
    '主な相談は、嘔吐、おもらし、ペットのおしっこ・うんち・毛、灯油こぼし、食べこぼし、シートのシミ、タバコのヤニと臭いです。100℃スチームとリンサーで汚れと臭いを抽出します。作業の目安は1.5〜3時間です。施工後の自然乾燥は約3〜5時間で、その間は窓を少し開けます。掲載エリア内は、スケジュールの空き次第で最短即日の案内があります。到着時刻は空き次第です。',
    '',
    `料金は税込です。洗浄1席 ${seat}。後部座席シートのみは${yen(CAR_PRICING.rearSeatBasic)}。車内全体は、軽自動車・軽SUV ${yen(CAR_PRICING.lightBasic)}〜、普通車 ${yen(CAR_PRICING.regularBasic)}〜、大型車・SUV・ミニバン（6人乗り以上）${yen(CAR_PRICING.largeBasic)}〜。灯油こぼし専用洗浄は1席${yen(CAR_PRICING.kerosenePerSeat)}。エアコン内部洗浄（簡易洗浄）は${yen(CAR_PRICING.acInternalWash)}です。`,
    '',
    `トラックは2t ${yen(TRUCK_PRICING.ton2Cab)}（車内洗浄のみ、寝台ベッドなし）、4tはキャビン ${yen(TRUCK_PRICING.ton4Cab)}・ベッド ${yen(TRUCK_PRICING.ton4Bed)}・合計 ${yen(TRUCK_PRICING.ton4Total)}、10tはキャビン ${yen(TRUCK_PRICING.ton10Cab)}・ベッド ${yen(TRUCK_PRICING.ton10Bed)}・合計 ${yen(TRUCK_PRICING.ton10Total)}です。バスは2連席1区画 ${yen(BUS_TWO_SEAT_FROM)}〜です。部分クリーニングは追加出張料がかかる場合があります。実際の金額は、現車を確認してから案内します。電話・LINE・フォームでご相談ください。現場で作業前に金額を確定し、了承後に施工します。`,
    '',
    `出張費は対応エリア無料です。${travelFeeExtraNames().join('、')}は、${TRAVEL_FEE_EXTRA_NOTE}。決済方法は${OPERATOR.paymentAcceptedLabel}です。`,
    '',
    'ご利用の流れ:',
    '1. 無料相談・お見積もり。電話・LINE・フォームで状況を伺います。',
    `2. ご指定場所へ急行。${NATIONAL_POWER_WORDING}。持込費用は${yen(POWER_BRING_IN_FEE)}です。現場にコンセントがある場合は、そちらも使えます。`,
    '3. プロの徹底洗浄（1.5〜3時間）。100℃スチームでの殺菌と、リンサーによるすすぎ洗いで、汚れと臭いを抽出します。',
    `4. 完了確認・お支払い。仕上がりを確認して完了です。${PAYMENT_FLOW_SENTENCE}`,
    '5. 自然乾燥（3〜5時間）。窓を少し開けて乾かします。',
    '',
    `受付は365日24時間です。夜中や朝早くでも、お電話かLINEで相談できます。伺える時間は空き次第です。電話 ${TEL} とLINEは全国共通です。どの地域からでも同じ窓口です。${NATIONAL_POWER_WORDING}。`,
    '',
    `運営は${STORE_NAME}です。代表者は${OPERATOR.representative}。所在地は〒${OPERATOR.postalCode}　${OPERATOR.fullAddress}です。${HQ_FIELD_SENTENCE}。年間300台以上の出張車内クリーニングを手がけています。症状別のページと市区のページは、各都道府県ページの配下にあります。`,
    '',
    '## ページ',
    '',
    mdLink(
      '全国の出張車内クリーニング',
      '/aio',
      '全国案内。電話とLINEで相談します',
    ),
    mdLink(
      '灯油こぼしのお預かり（工場で洗浄）',
      TOUYU_HOKEN_HUB_PATH,
      INSURANCE_ONLY_SENTENCE,
    ),
    '',
    ...areaSection(),
    ...citySection(),
    ...touyuInsuranceSection(),
    '## ブログ',
    '',
    mdLink('施工実例ブログ', '/blog', '出張車内クリーニングの施工実例'),
    '',
    '## 連絡先',
    '',
    mdLink(`電話 ${TEL}`, `tel:${TEL}`, '全国共通。受付は365日24時間'),
    mdLink('公式LINE', LINE_URL, '全国共通'),
    mdLink('Instagram', INSTAGRAM_URL),
    '',
  ];

  return `${lines.join('\n').trimEnd()}\n`;
}
