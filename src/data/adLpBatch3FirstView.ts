import type { FAQItem } from '@/data/seoData';
import { adsRegionLabel, type ChibaTruckFirstView } from '@/data/adLpBatch1FirstView';
import type { Batch2FirstView } from '@/data/adLpBatch2FirstView';
import { CAR_PRICING, TRUCK_PRICING, yen } from '@/data/pricingConstants';

/**
 * Batch-3 Google Ads landing pages.
 * The first view uses the ad keyword for that URL, the region name, and one benefit.
 * Osaka `/shanai-nioi/` 301s to `/mold-odor/`. The live slug uses the 車内の臭い heading.
 * The Osaka truck h1 stays on the prefecture truck rule.
 */

export type Batch3FirstView = Batch2FirstView;

/** Ads keyword is 車内の臭い. Ozone stays a method, not the heading. */
export const AICHI_SHANAI_NIOI_LEAD =
  '車内の臭いは、まず原因を確認してから洗浄します。オゾンだけで終わらせません。作業中、お客様の立ち会いは不要です。';

function cabinSmellCopy(label: string): Batch3FirstView {
  return {
    mainTitle: `${label}の車内の臭い｜原因を確認して洗浄します`,
    subtitle: `${label}｜車内の臭い`,
    highlightLine1: '車内の臭い',
    highlightLine2: '原因を確認して洗浄',
    subcatch: '車内の臭いは、まず原因を確認してから洗浄します。オゾンだけで終わらせません。',
    footerText: `${label}の車内の臭いに出張します。`,
    benefit: AICHI_SHANAI_NIOI_LEAD,
  };
}

function ozoneCopy(label: string): Batch3FirstView {
  return {
    mainTitle: `${label}の車内オゾン消臭｜洗って消します`,
    subtitle: `${label}｜車内 オゾン 消臭`,
    highlightLine1: '車内オゾン消臭',
    highlightLine2: '洗って消す',
    subcatch: `${label}の車内は、オゾンだけで終わらせません。`,
    footerText: `${label}の車内オゾン消臭に出張します。`,
    benefit: '車内の臭いを、オゾンだけでなく洗浄で消します。',
  };
}

function usedCarTobaccoCopy(label: string): Batch3FirstView {
  return {
    mainTitle: `${label}の中古車タバコ臭を、内装から洗います`,
    subtitle: `${label}｜中古車タバコ臭`,
    highlightLine1: '中古車タバコ臭',
    highlightLine2: '内装から洗浄',
    subcatch: `${label}の中古車に残ったタバコ臭を、その日に洗います。`,
    footerText: `${label}の中古車タバコ臭に出張します。`,
    benefit: '中古車に残ったタバコ臭を、シートと天井から洗います。',
  };
}

function accidentCopy(label: string): Batch3FirstView {
  return {
    mainTitle: `${label}の車のおもらしを、座席から洗浄`,
    subtitle: `${label}｜車 おもらし`,
    highlightLine1: '車のおもらし',
    highlightLine2: '臭いとシミを除去',
    subcatch: `${label}の車でおもらししても、座席から洗います。`,
    footerText: `${label}の車のおもらしに出張します。`,
    benefit: '車のおもらしの臭いとシミを、座席から洗います。',
  };
}

export function resolveBatch3FirstView(
  regionId: string,
  slug: string,
  regionName: string,
): Batch3FirstView | null {
  const label = adsRegionLabel(regionName);
  if (regionId === 'osaka' && slug === 'mold-odor') return cabinSmellCopy(label);
  if (regionId === 'osaka' && slug === 'shanai-nioi') return ozoneCopy(label);
  if (regionId === 'aichi' && slug === 'shanai-nioi') return cabinSmellCopy(label);
  if (regionId === 'fukuoka' && slug === 'shanai-nioi') return ozoneCopy(label);
  if (regionId === 'osaka' && slug === 'evaporator-senjo') {
    return {
      mainTitle: '大阪の車のエアコンカビ臭いを、洗浄で改善',
      subtitle: '大阪｜車 エアコン カビ臭い',
      highlightLine1: 'エアコンのカビ臭い',
      highlightLine2: '内部から洗浄',
      subcatch: '大阪の車のエアコンがカビ臭いとき、その日に洗います。',
      footerText: '大阪の車のエアコンカビ臭いに出張します。',
      benefit: 'エアコンのカビ臭いを、内部洗浄で減らします。',
    };
  }
  if (regionId === 'osaka' && slug === 'chuko-kareisyu') {
    return {
      mainTitle: '大阪の中古車加齢臭を、内装から洗います',
      subtitle: '大阪｜中古車加齢臭',
      highlightLine1: '中古車加齢臭',
      highlightLine2: '内装から洗浄',
      subcatch: '大阪の中古車に残った加齢臭を、その日に洗います。',
      footerText: '大阪の中古車加齢臭に出張します。',
      benefit: '中古車に残った加齢臭を、シートと天井から洗います。',
    };
  }
  if (regionId === 'osaka' && slug === 'seat-cleaning') {
    return {
      mainTitle: '大阪の車シート丸洗い業者｜1脚から出張',
      subtitle: '大阪｜車 シート 丸洗い 業者',
      highlightLine1: 'シート丸洗い',
      highlightLine2: '業者が出張',
      subcatch: '大阪のシートを、業者が1脚から丸洗いします。',
      footerText: '大阪の車シート丸洗いに出張します。',
      benefit: '車のシートを、業者が1脚から丸洗いします。',
    };
  }
  if ((regionId === 'aichi' || regionId === 'fukuoka') && slug === 'chuko-tabako') {
    return usedCarTobaccoCopy(label);
  }
  if (regionId === 'aichi' && slug === 'pet-nioi') {
    return {
      mainTitle: '愛知の車のペット臭を、シートから洗います',
      subtitle: '愛知｜車 ペット臭',
      highlightLine1: '車のペット臭',
      highlightLine2: 'シートから洗浄',
      subcatch: '愛知の車のペット臭を、その日に洗います。',
      footerText: '愛知の車のペット臭に出張します。',
      benefit: '車のペット臭を、毛と皮脂ごと洗い流します。',
    };
  }
  if (regionId === 'fukuoka' && slug === 'omorashi') return accidentCopy(label);
  if (regionId === 'fukuoka' && slug === 'kareisyu') {
    return {
      mainTitle: '福岡の車の加齢臭を、シートから洗います',
      subtitle: '福岡｜車 加齢臭',
      highlightLine1: '車の加齢臭',
      highlightLine2: 'シートから洗浄',
      subcatch: '福岡の車の加齢臭を、その日に洗います。',
      footerText: '福岡の車の加齢臭に出張します。',
      benefit: '車の加齢臭を、シートと天井の皮脂ごと洗います。',
    };
  }
  return null;
}

const seatPrice = `洗浄1席 ${yen(CAR_PRICING.seatSingleBasic)}`;

function ozoneFaq(): FAQItem {
  return {
    q: '車内のオゾン消臭はできますか？',
    a: 'オゾンだけで終わらせず、シートと床の汚れを洗ってから仕上げます。オゾンだけでは汚れが残ると臭いが戻ることがあります。どこまで改善できるかは作業前にお伝えします。',
  };
}

export function batch3ExtraFaqs(regionId: string, slug: string): FAQItem[] {
  if (regionId === 'osaka' && (slug === 'mold-odor' || slug === 'shanai-nioi')) return [ozoneFaq()];
  if ((regionId === 'aichi' || regionId === 'fukuoka') && slug === 'shanai-nioi') return [ozoneFaq()];
  if (regionId === 'osaka' && slug === 'evaporator-senjo') {
    return [
      {
        q: '車のエアコンがカビ臭いは洗えますか？',
        a: 'エアコンをつけたときのカビ臭いは、内部の洗浄と車内の洗浄をあわせて減らします。フィルターを替えただけでは残ることがあります。どこまで改善できるかは、現車を確認してからお伝えします。',
      },
    ];
  }
  if (regionId === 'osaka' && slug === 'chuko-kareisyu') {
    return [
      {
        q: '中古車の加齢臭は洗えますか？',
        a: '前の使用者の皮脂や生活臭が残ったシートと天井を洗って減らします。完全に無臭にならないことがあります。どこまで改善できるかは作業前にお伝えします。',
      },
    ];
  }
  if (regionId === 'osaka' && slug === 'seat-cleaning') {
    return [
      {
        q: '車のシート丸洗いは業者に頼めますか？',
        a: `はい。大阪へ出張し、${seatPrice}からシートを丸洗いします。布シートも革シートも、素材を見てから洗います。`,
      },
    ];
  }
  if ((regionId === 'aichi' || regionId === 'fukuoka') && slug === 'chuko-tabako') {
    return [
      {
        q: '中古車のタバコ臭は洗えますか？',
        a: '天井とシートに残ったタバコの臭いを洗って減らします。長く吸われていた車は、完全に無臭にならないことがあります。どこまで改善できるかは作業前にお伝えします。',
      },
    ];
  }
  if (regionId === 'aichi' && slug === 'pet-nioi') {
    return [
      {
        q: '車のペット臭は取れますか？',
        a: 'シートに残った毛・皮脂・尿の臭いを洗って減らします。染み込みが深いときは、完全に無臭にならないことがあります。電話・LINE・フォームでご相談ください。',
      },
    ];
  }
  if (regionId === 'fukuoka' && slug === 'omorashi') {
    return [
      {
        q: '車でおもらししたシートは洗えますか？',
        a: `はい。おもらしの臭いとシミを、座席の奥から洗います。乾いて見えなくても臭いが残ることがあります。${seatPrice}です。`,
      },
    ];
  }
  if (regionId === 'fukuoka' && slug === 'kareisyu') {
    return [
      {
        q: '車の加齢臭は洗えますか？',
        a: 'シートと天井に付いた皮脂の臭いを洗って減らします。完全に無臭にならないことがあります。どこまで改善できるかは作業前にお伝えします。',
      },
    ];
  }
  return [];
}

/** Osaka truck ad (トラック 臭い 消し). H1 stays on the prefecture truck rule. */
export function osakaTruckFirstView(): ChibaTruckFirstView {
  const ton2 = yen(TRUCK_PRICING.ton2Cab);
  const ton4 = yen(TRUCK_PRICING.ton4Cab);
  const ton10 = yen(TRUCK_PRICING.ton10Cab);
  const bed = yen(TRUCK_PRICING.ton4Bed);
  return {
    mainTitle: '大阪府の出張トラックキャビン清掃',
    subtitle: '大阪｜トラックの臭い消し',
    highlightLine1: 'トラックの臭い消し',
    highlightLine2: 'キャビンから洗浄',
    subcatch: '大阪のトラックの臭いを、キャビンごと消します。',
    footerText: `2t ${ton2} / 4t ${ton4} / 10t ${ton10}`,
    benefit: 'トラックの臭いを、キャビンごと洗って消します。',
    fvImage: '/images/truck-fv.png',
    priceHookMain: `2t ${ton2}`,
    priceHookSub: `4t ${ton4} / 10t ${ton10}（税込・車内洗浄）`,
    priceHookNote: `4t・10tの寝台ベッドは別途${bed}。作業前に見積を出します。`,
    faq: {
      q: 'トラックの臭いは消せますか？料金はいくらですか？',
      a: `キャビンに残ったタバコ・汗・飲食の臭いを洗って減らします。車内洗浄は2t ${ton2}、4t ${ton4}、10t ${ton10}（税込）です。4t・10tの寝台ベッドは別途${bed}です。金額は作業前に確定します。`,
    },
  };
}
