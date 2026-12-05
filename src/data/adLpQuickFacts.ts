import { CAR_PRICING, yen } from '@/data/pricingConstants';

export type AdLpQuickFactSet = {
  intentLabel: string;
  priceLabel: string;
  durationLabel: string;
  areaLabel: (displayName: string) => string;
};

const areaDefault = (displayName: string) => `${displayName}へ出張費無料`;
const seatWash = `洗浄1席 ${yen(CAR_PRICING.seatSingleBasic)}`;
const seatAndLight = `${seatWash}／軽${yen(CAR_PRICING.lightBasic)}〜`;
const seatAndRegular = `${seatWash}／普通${yen(CAR_PRICING.regularBasic)}〜`;
const acWash = `エアコン内部洗浄 ${yen(CAR_PRICING.acInternalWash)}`;

/** Near-fold facts for Ads Landing page experience (price / time / area). */
export const AD_LP_QUICK_FACTS: Record<string, AdLpQuickFactSet> = {
  'kuruma-nioitori': {
    intentLabel: '車の匂い取り',
    priceLabel: seatAndLight,
    durationLabel: '約1.5〜3時間',
    areaLabel: areaDefault,
  },
  'kuruma-nioi-keshi': {
    intentLabel: '車の匂い消し・消臭',
    priceLabel: seatAndLight,
    durationLabel: '約1.5〜3時間',
    areaLabel: areaDefault,
  },
  'shanai-shoshu': {
    intentLabel: '車内消臭・脱臭',
    priceLabel: seatAndLight,
    durationLabel: '約1.5〜3時間',
    areaLabel: areaDefault,
  },
  'ac-nioi': {
    intentLabel: 'エアコン臭い対策',
    priceLabel: acWash,
    durationLabel: '約1〜2.5時間',
    areaLabel: areaDefault,
  },
  'ac-kusai': {
    intentLabel: 'エアコン臭い対策',
    priceLabel: acWash,
    durationLabel: '約1〜2.5時間',
    areaLabel: areaDefault,
  },
  'car-ac-cleaning': {
    intentLabel: '車エアコンクリーニング',
    priceLabel: acWash,
    durationLabel: '約1〜3時間',
    areaLabel: areaDefault,
  },
  'evaporator-senjo': {
    intentLabel: 'エバポレーター洗浄',
    priceLabel: acWash,
    durationLabel: '約1〜2.5時間',
    areaLabel: areaDefault,
  },
  'seat-cleaning': {
    intentLabel: '車シートクリーニング',
    priceLabel: seatWash,
    durationLabel: '約1〜2時間（範囲による）',
    areaLabel: areaDefault,
  },
  'seat-senjo': {
    intentLabel: '車シート洗浄',
    priceLabel: seatWash,
    durationLabel: '約1〜2時間（範囲による）',
    areaLabel: areaDefault,
  },
  kareisyu: {
    intentLabel: '加齢臭・車内消臭',
    priceLabel: seatAndLight,
    durationLabel: '約2〜3時間',
    areaLabel: areaDefault,
  },
  'chuko-kareisyu': {
    intentLabel: '中古車加齢臭対策',
    priceLabel: seatAndRegular,
    durationLabel: '約2〜3.5時間',
    areaLabel: areaDefault,
  },
  'shanai-nioi': {
    intentLabel: '車内の臭い対策',
    priceLabel: seatAndLight,
    durationLabel: '約1.5〜3時間',
    areaLabel: areaDefault,
  },
  omorashi: {
    intentLabel: 'おもらし・尿染み',
    priceLabel: seatWash,
    durationLabel: '約1.5〜3時間',
    areaLabel: areaDefault,
  },
  ase: {
    intentLabel: '汗臭・汗ジミ洗浄',
    priceLabel: seatWash,
    durationLabel: '約1〜2時間',
    areaLabel: areaDefault,
  },
  'kyuto-cleaning': {
    intentLabel: '嘔吐クリーニング',
    priceLabel: seatAndLight,
    durationLabel: '約2〜4時間',
    areaLabel: areaDefault,
  },
  'interior-cleaning': {
    intentLabel: '車内クリーニング',
    priceLabel: seatAndLight,
    durationLabel: '約1.5〜3時間',
    areaLabel: areaDefault,
  },
  oshikko: {
    intentLabel: 'おしっこ汚れ・消臭',
    priceLabel: seatWash,
    durationLabel: '約1.5〜3時間',
    areaLabel: areaDefault,
  },
  'touyu-kobosi': {
    intentLabel: '灯油こぼし洗浄',
    priceLabel: `${yen(CAR_PRICING.kerosenePerSeat)}/席`,
    durationLabel: '約2〜4時間',
    areaLabel: areaDefault,
  },
  'pet-ke': {
    intentLabel: 'ペット毛・清掃',
    priceLabel: seatAndLight,
    durationLabel: '約1.5〜3時間',
    areaLabel: areaDefault,
  },
  'tabako-yani': {
    intentLabel: 'タバコ臭・ヤニ洗浄',
    priceLabel: seatAndLight,
    durationLabel: '約2〜4時間',
    areaLabel: areaDefault,
  },
  'dengen-fuyou': {
    intentLabel: '出張車内清掃',
    priceLabel: seatAndLight,
    durationLabel: '約1.5〜3時間',
    areaLabel: areaDefault,
  },
  unko: {
    intentLabel: '車のうんち・除菌',
    priceLabel: seatWash,
    durationLabel: '約1.5〜3時間',
    areaLabel: areaDefault,
  },
};

const QUICK_FACT_ALIASES: Record<string, string> = {
  'vomit-cleaning': 'kyuto-cleaning',
  'gero-cleaning': 'kyuto-cleaning',
  'hoken-kyuto': 'kyuto-cleaning',
  'kodomo-kyuto': 'kyuto-cleaning',
  'odor-removal': 'kuruma-nioi-keshi',
  'seat-washing': 'seat-senjo',
  'ac-mold': 'evaporator-senjo',
  'mobile-cleaning': 'interior-cleaning',
  'specialist-cleaning': 'interior-cleaning',
  'pet-unko': 'oshikko',
  'pet-waste': 'oshikko',
  'pet-hair-odor': 'pet-ke',
  'tobacco-odor': 'tabako-yani',
  'mold-odor': 'shanai-shoshu',
  'shutchou-senmon': 'interior-cleaning',
};

export function getAdLpQuickFacts(slug: string): AdLpQuickFactSet | undefined {
  const resolved = QUICK_FACT_ALIASES[slug] ?? slug;
  return AD_LP_QUICK_FACTS[resolved] ?? AD_LP_QUICK_FACTS[slug];
}
