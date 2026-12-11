/**
 * Published car prices. The on-page table in Pricing.astro is the source.
 * *UnchiOutoWash is the whole-car price that includes ウンチ・嘔吐 追加洗浄.
 * It is not a 消臭セット.
 */
export const CAR_PRICING = {
  lightBasic: 24_000,
  regularBasic: 29_000,
  largeBasic: 38_000,
  /** 軽自動車・軽SUVの基本料金＋ウンチ・嘔吐 追加洗浄 */
  lightUnchiOutoWash: 26_000,
  /** 普通車の基本料金＋ウンチ・嘔吐 追加洗浄 */
  regularUnchiOutoWash: 32_000,
  /** 大型車・SUV・ミニバンの基本料金＋ウンチ・嘔吐 追加洗浄 */
  largeUnchiOutoWash: 42_000,
  seatSingleBasic: 18_000,
  rearSeatBasic: 22_000,
  kerosenePerSeat: 30_000,
  /** Optional add-on: simple A/C evaporator mist wash */
  acInternalWash: 10_000,
} as const;

export const TRUCK_PRICING = {
  /** 2t — 車内洗浄のみ（寝台ベッドなし） */
  ton2Cab: 29_000,
  /** 4t */
  ton4Cab: 37_000,
  ton4Bed: 8_000,
  ton4Total: 45_000,
  /** 10t */
  ton10Cab: 39_000,
  ton10Bed: 8_000,
  ton10Total: 47_000,
} as const;

/** Visible bus table in Pricing.astro: 2連席 1区画（基本）. */
export const BUS_TWO_SEAT_FROM = 22_000;

/** Owner-approved truck benefit. Same words on the first view, middle CTA, and footer. */
export const TRUCK_SPILL_BED_BENEFIT = '砂や汁こぼし、ベッドの汚れも対応';

export function yen(amount: number): string {
  return `${amount.toLocaleString('ja-JP')}円`;
}

/** Most prominent published price. Same words on the hero, CTA, and price table. */
export function carMainPriceLabel(): string {
  return `洗浄1席 ${yen(CAR_PRICING.seatSingleBasic)}`;
}

/**
 * Google Ads CTR用の共通価格フック（車LP専用・トラック/バスは使わない）。
 * RSA・FV・QuickFactsで同一文言に揃える。
 */
export function carFvPriceHookMain(): string {
  return carMainPriceLabel();
}

/** Approved first-view price. Whole-car prices stay in the sub line. */
export function carFirstViewPriceMain(): string {
  return carMainPriceLabel();
}

export function carFirstViewPriceClasses(): string {
  return `軽${yen(CAR_PRICING.lightBasic)}〜・普通${yen(CAR_PRICING.regularBasic)}〜・大型${yen(CAR_PRICING.largeBasic)}〜`;
}

/** Whole-car ウンチ・嘔吐 wash. Amounts are the published totals, not a 消臭セット. */
export function carUnchiOutoWashPrices(): string {
  return `ウンチ・嘔吐 洗浄：軽${yen(CAR_PRICING.lightUnchiOutoWash)}・普通${yen(CAR_PRICING.regularUnchiOutoWash)}・大型${yen(CAR_PRICING.largeUnchiOutoWash)}`;
}

export const CAR_UNCHI_OUTO_WASH_ASIDE = '（基本料金＋追加洗浄料金）';

/** Cab wash only. 4t and 10t sleeper beds are extra (see TRUCK_PRICING.*Bed). */
export function truckCabPriceSummary(): string {
  return `2t ${yen(TRUCK_PRICING.ton2Cab)} / 4t ${yen(TRUCK_PRICING.ton4Cab)} / 10t ${yen(TRUCK_PRICING.ton10Cab)}`;
}

export function busTwoSeatPriceLabel(): string {
  return `2連席1区画 ${yen(BUS_TWO_SEAT_FROM)}〜`;
}

/** Keep an existing truck benefit, and add the spill/bed line once. */
export function truckPageBenefit(existing?: string): string {
  if (!existing) return TRUCK_SPILL_BED_BENEFIT;
  if (existing.includes(TRUCK_SPILL_BED_BENEFIT)) return existing;
  const sep = /[。！？]$/.test(existing) ? '' : '。';
  return `${existing}${sep}${TRUCK_SPILL_BED_BENEFIT}`;
}

/** Passenger-car regional pages only. Not for truck, bus, or touyu-hoken. */
export const CAR_ATTENDANCE_LINE = '作業中、お客様の立ち会いは不要です。';

/** Append the attendance line once. Does not invent a benefit when none exists. */
export function withCarAttendance(existing: string): string {
  if (existing.includes(CAR_ATTENDANCE_LINE)) return existing;
  const sep = /[。！？]$/.test(existing) ? '' : '。';
  return `${existing}${sep}${CAR_ATTENDANCE_LINE}`;
}

export function carFirstViewPriceSub(displayName?: string, regionName?: string): string {
  const classes = carFirstViewPriceClasses();
  if (isTravelFeeExtra(regionName ?? displayName)) return `${classes}｜税込`;
  const area = displayName ? `${displayName}へ出張費エリア無料` : '税込・出張費エリア無料';
  return `${classes}｜${area}`;
}

/** True when a price line still names a cancelled 消臭セット. */
export function firstViewPriceOmitsDeodorizeSet(label: string): boolean {
  return label.includes('消臭セット');
}

/** Prefectures where the published price does not include travel. */
const TRAVEL_FEE_EXTRA_REGIONS = [
  '熊本県',
  '福井県',
  '和歌山県',
  '滋賀県',
  '岐阜県',
  '静岡県',
  '佐賀県',
] as const;

export const TRAVEL_FEE_EXTRA_NOTE = '地域により出張費が加算されます。詳細は、お問合せ下さい';

/** Shiga only. Other extra-fee prefectures keep TRAVEL_FEE_EXTRA_NOTE. */
export const SHIGA_TRAVEL_FEE_FROM = 5_000;

export function isShigaRegion(regionName?: string | null): boolean {
  return Boolean(regionName?.includes('滋賀'));
}

export function isTravelFeeExtra(regionName?: string | null): boolean {
  if (!regionName) return false;
  return TRAVEL_FEE_EXTRA_REGIONS.some((name) => regionName.includes(name));
}

/** Visible surcharge sentence. Shiga states the published minimum. */
export function travelFeeExtraNote(regionName?: string | null): string {
  if (isShigaRegion(regionName)) {
    return `地域により出張費（${yen(SHIGA_TRAVEL_FEE_FROM)}〜）が加算されます。詳細は、お問合せ下さい`;
  }
  return TRAVEL_FEE_EXTRA_NOTE;
}

export function travelFeeAreaLabel(displayName: string, regionName?: string): string {
  const area = regionName ?? displayName;
  if (isTravelFeeExtra(area)) {
    if (isShigaRegion(area)) {
      return `${displayName}は地域により出張費（${yen(SHIGA_TRAVEL_FEE_FROM)}〜）が加算されます`;
    }
    return `${displayName}は地域により出張費が加算されます`;
  }
  return `${displayName}へ出張費無料`;
}

/** Swap published “travel is free” sentences on the seven extra-fee prefectures. */
export function rewriteTravelFeeText(text: string, regionName?: string): string {
  if (!isTravelFeeExtra(regionName)) return text;
  const note = `${travelFeeExtraNote(regionName)}。`;
  return text
    .replaceAll('出張費は原則無料です。', note)
    .replaceAll('出張費は対応エリア無料です。', note)
    .replaceAll('対応エリアは出張費無料でご案内します。', note);
}

export function carFvPriceHookSub(displayName?: string, regionName?: string): string {
  return carFirstViewPriceSub(displayName, regionName);
}

/** AIO comparison table — published wash prices (tax included). Lead with one seat. */
export function carComparisonPriceSummary(): string {
  return `${carMainPriceLabel()}／軽自動車 ${yen(CAR_PRICING.lightBasic)}〜／普通車 ${yen(CAR_PRICING.regularBasic)}〜／大型車 ${yen(CAR_PRICING.largeBasic)}〜`;
}

/** FAQ / snippet — one seat first, then the whole-car prices on the table. */
export function carPricingFaqSnippet(): string {
  return `当店の${carMainPriceLabel()}、後部座席シートのみは${yen(CAR_PRICING.rearSeatBasic)}、車内全体は軽自動車${yen(CAR_PRICING.lightBasic)}〜・普通車${yen(CAR_PRICING.regularBasic)}〜・大型車${yen(CAR_PRICING.largeBasic)}〜です。灯油こぼし専用洗浄は1席${yen(CAR_PRICING.kerosenePerSeat)}、エアコン内部洗浄（簡易）は${yen(CAR_PRICING.acInternalWash)}です。出張費は対応エリア無料です。`;
}
