import type { FAQItem } from '@/data/seoData';
import { TRUCK_PRICING, yen } from '@/data/pricingConstants';

/**
 * Batch-1 Google Ads landing pages (2026-11-29).
 * The first view uses the ad keyword, the region name, and one benefit.
 * That same benefit is repeated beside the hero CTA, the middle CTA, and the footer CTA.
 * Region-specific FV overrides still exist, but the page applies this copy after them.
 */

export type Batch1FirstView = {
  mainTitle: string;
  subtitle: string;
  highlightLine1: string;
  highlightLine2: string;
  subcatch: string;
  footerText: string;
  /** Customer benefit repeated in the hero, middle, and footer CTA. */
  benefit: string;
};

export type ChibaTruckFirstView = Batch1FirstView & {
  fvImage: string;
  priceHookMain: string;
  priceHookSub: string;
  priceHookNote: string;
  faq: FAQItem;
};

const BATCH1_REGION_IDS = new Set([
  'osaka',
  'aichi',
  'hyogo',
  'fukuoka',
  'okinawa',
  'miyagi',
  'tochigi',
  'gunma',
  'chiba',
]);

/** Short label used in ad headlines. Okinawa stays on the published service area. */
export function adsRegionLabel(regionName: string): string {
  if (regionName.includes('沖縄')) return '沖縄本島';
  return regionName.replace(/(都|道|府|県)$/u, '');
}

function smellCopy(label: string): Batch1FirstView {
  return {
    mainTitle: `${label}で車の匂い消しなら、洗って消します`,
    subtitle: `${label}｜車の消臭・車の匂い消し`,
    highlightLine1: '車の匂い消し',
    highlightLine2: '洗って消す',
    subcatch: `${label}の車の消臭は、シートの奥から。`,
    footerText: `${label}で車の匂い消しに出張します。`,
    benefit: 'シートの奥まで洗って、車の匂いを消します。',
  };
}

function cabinSmellCopy(label: string): Batch1FirstView {
  return {
    mainTitle: `${label}の車内消臭なら、臭いの元から洗います`,
    subtitle: `${label}｜車内の臭い・車内脱臭`,
    highlightLine1: '車内の臭い',
    highlightLine2: 'プロが消臭',
    subcatch: `${label}のシートの臭いも、車内ごと洗います。`,
    footerText: `${label}の車内消臭・脱臭に出張します。`,
    benefit: '車内の臭いを、シートの汚れごと洗い流します。',
  };
}

function interiorCopy(label: string): Batch1FirstView {
  return {
    mainTitle: `${label}の車内クリーニング専門業者｜プロが清掃`,
    subtitle: `${label}｜車内クリーニング専門店`,
    highlightLine1: '車内清掃のプロ',
    highlightLine2: '出張で洗浄',
    subcatch: `${label}の車内を、専門業者がきれいにします。`,
    footerText: `${label}の車内クリーニングに出張します。`,
    benefit: '車内クリーニングの専門業者が、駐車場でプロ清掃します。',
  };
}

function vomitCopy(label: string): Batch1FirstView {
  return {
    mainTitle: `${label}の車内嘔吐清掃｜吐いた臭いを消す`,
    subtitle: `${label}｜車内嘔吐・吐いた掃除`,
    highlightLine1: '車内で吐いた',
    highlightLine2: '臭いまで洗う',
    subcatch: `${label}の車内嘔吐の臭いを、その日に消します。`,
    footerText: `${label}の車内嘔吐清掃に出張します。`,
    benefit: '車内で吐いた臭いを、その日のうちに洗い流します。',
  };
}

function chibaOnly(slug: string): Batch1FirstView | null {
  switch (slug) {
    case 'kuruma-nioitori':
      return {
        mainTitle: '千葉で車の匂い取りなら、洗って取ります',
        subtitle: '千葉｜車の匂い取り',
        highlightLine1: '車の匂い取り',
        highlightLine2: '洗浄で消す',
        subcatch: '千葉の車の匂いを、その日に取ります。',
        footerText: '千葉の車の匂い取りに出張します。',
        benefit: '車の匂いを、スプレーではなく洗浄で取ります。',
      };
    case 'oshikko':
      return {
        mainTitle: '千葉の車のおしっこ・おもらしを洗浄',
        subtitle: '千葉｜車 おしっこ・お漏らし・おもらし',
        highlightLine1: 'おしっこ・おもらし',
        highlightLine2: '臭いとシミを除去',
        subcatch: '千葉の車でおもらししても、座席から洗います。',
        footerText: '千葉のおしっこ・お漏らしに出張します。',
        benefit: 'おしっこ・お漏らし・おもらしの臭いとシミを、座席から洗います。',
      };
    case 'seat-cleaning':
      return {
        mainTitle: '千葉の車シート掃除業者｜シート丸洗い',
        subtitle: '千葉｜車 シート 掃除・丸洗い業者',
        highlightLine1: 'シート丸洗い',
        highlightLine2: '業者が出張',
        subcatch: '千葉のシートを、1脚から丸洗いします。',
        footerText: '千葉の車シート掃除に出張します。',
        benefit: '車のシートを、業者が1脚から丸洗いします。',
      };
    case 'unko':
      return {
        mainTitle: '千葉の車のうんち汚れを除菌洗浄',
        subtitle: '千葉｜車 うんち',
        highlightLine1: '車のうんち',
        highlightLine2: '除菌して消臭',
        subcatch: '千葉の車のうんちを、臭いまで洗います。',
        footerText: '千葉の車のうんちに出張します。',
        benefit: '車のうんち汚れを除菌し、臭いまで洗います。',
      };
    case 'ac-nioi':
      return {
        mainTitle: '千葉の車エアコン臭いを洗浄で改善',
        subtitle: '千葉｜車 エアコン臭い',
        highlightLine1: 'エアコンの臭い',
        highlightLine2: '車内ごと洗浄',
        subcatch: '千葉の車のエアコン臭いを、その日に洗います。',
        footerText: '千葉の車エアコン臭いに出張します。',
        benefit: 'エアコンをつけたときの臭いを、車内洗浄で減らします。',
      };
    case 'shanai-nioi':
      return {
        mainTitle: '千葉の水没車・冠水車の臭い取り',
        subtitle: '千葉｜水没車の臭い・冠水車の臭い',
        highlightLine1: '水没・冠水の臭い',
        highlightLine2: '出張で洗浄',
        subcatch: '千葉の水没車・冠水車の臭いを洗います。',
        footerText: '千葉の水没・冠水の臭いに出張します。',
        benefit: '水没・冠水でついた車の臭いを、シートと床から洗います。',
      };
    default:
      return null;
  }
}

/**
 * First-view copy for a page that is actually served.
 * `kyuto-cleaning` in the ad often 301s to `vomit-cleaning`, and Osaka
 * `kuruma-nioi-keshi` 301s to `odor-removal`. Pass the live slug.
 */
export function resolveBatch1FirstView(
  regionId: string,
  slug: string,
  regionName: string,
): Batch1FirstView | null {
  if (regionId === 'chiba') {
    const chiba = chibaOnly(slug);
    if (chiba) return chiba;
  }
  if (!BATCH1_REGION_IDS.has(regionId)) return null;
  const label = adsRegionLabel(regionName);
  if (slug === 'kuruma-nioi-keshi' || (slug === 'odor-removal' && regionId === 'osaka')) {
    return smellCopy(label);
  }
  if (slug === 'shanai-shoshu') return cabinSmellCopy(label);
  if (slug === 'interior-cleaning') return interiorCopy(label);
  if (slug === 'kyuto-cleaning' || slug === 'vomit-cleaning') return vomitCopy(label);
  return null;
}

export function batch1ExtraFaqs(regionId: string, slug: string): FAQItem[] {
  if (regionId === 'chiba' && slug === 'shanai-nioi') {
    return [
      {
        q: '水没車・冠水車の臭いは取れますか？',
        a: '水が引いたあとの泥とカビ臭は、シートと床を洗って減らします。長く水に浸かった車は内装の奥まで湿っていることがあり、どこまで改善できるかは、現車を確認してからお伝えします。',
      },
    ];
  }
  return [];
}

/** Chiba truck ad (トラック 臭い). H1 stays on the prefecture truck rule. */
export function chibaTruckFirstView(): ChibaTruckFirstView {
  const ton2 = yen(TRUCK_PRICING.ton2Cab);
  const ton4 = yen(TRUCK_PRICING.ton4Cab);
  const ton10 = yen(TRUCK_PRICING.ton10Cab);
  const bed = yen(TRUCK_PRICING.ton4Bed);
  return {
    mainTitle: '千葉県の出張トラックキャビン清掃',
    subtitle: '千葉｜トラックの臭い',
    highlightLine1: 'トラックの臭い',
    highlightLine2: 'キャビンから洗浄',
    subcatch: '千葉のトラックの臭いを、キャビンごと洗います。',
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
