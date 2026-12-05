import type { FAQItem } from '@/data/seoData';
import { regions } from '@/data/regions';
import { CAR_PRICING, yen } from '@/data/pricingConstants';
import { adsRegionLabel, type Batch1FirstView } from '@/data/adLpBatch1FirstView';

/**
 * Batch-2 Google Ads landing pages.
 * The first view uses the ad keyword for that URL, the region name, and one benefit.
 * The page repeats that benefit beside the hero CTA, the middle CTA, and the footer CTA.
 * Chiba pages already covered in batch 1 stay on that copy.
 */

export type Batch2FirstView = Batch1FirstView;

const AC_SMELL_REGIONS = new Set(['osaka', 'aichi', 'fukuoka', 'gunma']);
const CAR_AC_REGIONS = new Set(['okinawa', 'fukuoka', 'gunma']);
const URINE_REGIONS = new Set(['osaka', 'aichi']);
const NIOITORI_REGIONS = new Set(regions.map((region) => region.id).filter((id) => id !== 'chiba'));

function acSmellCopy(label: string): Batch2FirstView {
  return {
    mainTitle: `${label}の車のエアコン臭いを、洗浄で改善`,
    subtitle: `${label}｜車 エアコン臭い`,
    highlightLine1: '車のエアコン臭い',
    highlightLine2: '洗浄で改善',
    subcatch: `${label}のエアコンの臭いを、その日に洗います。`,
    footerText: `${label}の車のエアコン臭いに出張します。`,
    benefit: 'エアコンをつけたときの臭いを、車内洗浄で減らします。',
  };
}

function okinawaAcSmellCopy(): Batch2FirstView {
  return {
    mainTitle: '沖縄本島の車のエアコンが臭いとき、洗浄で改善',
    subtitle: '沖縄本島｜車のエアコンが臭い・エアコンカビ',
    highlightLine1: 'エアコンが臭い',
    highlightLine2: 'カビ臭も洗浄',
    subcatch: '沖縄本島の車のエアコンが臭いとき、その日に洗います。',
    footerText: '沖縄本島の車のエアコン臭いに出張します。',
    benefit: '車のエアコンが臭い、カビ臭いを、車内洗浄で減らします。',
  };
}

function smellRemovalCopy(label: string): Batch2FirstView {
  return {
    mainTitle: `${label}で車の匂い取りなら、洗って取ります`,
    subtitle: `${label}｜車の匂い取り`,
    highlightLine1: '車の匂い取り',
    highlightLine2: '洗浄で消す',
    subcatch: `${label}の車の匂いを、その日に取ります。`,
    footerText: `${label}の車の匂い取りに出張します。`,
    benefit: '車の匂いを、スプレーではなく洗浄で取ります。',
  };
}

function carAcCleaningCopy(label: string): Batch2FirstView {
  return {
    mainTitle: `${label}の車のエアコンクリーニング｜出張で洗浄`,
    subtitle: `${label}｜車 エアコンクリーニング`,
    highlightLine1: 'エアコンクリーニング',
    highlightLine2: '出張で洗浄',
    subcatch: `${label}の車のエアコンを、出張で洗います。`,
    footerText: `${label}のエアコンクリーニングに出張します。`,
    benefit: '車のエアコンクリーニングを、出張でその日に洗います。',
  };
}

function fukuokaSeatCopy(): Batch2FirstView {
  return {
    mainTitle: '福岡の車シートクリーニング｜業者が出張',
    subtitle: '福岡｜車シート クリーニング',
    highlightLine1: '車シートクリーニング',
    highlightLine2: '1脚から洗浄',
    subcatch: '福岡の車シートを、業者がきれいにします。',
    footerText: '福岡の車シートクリーニングに出張します。',
    benefit: '車シートを、業者が1脚からクリーニングします。',
  };
}

function okinawaCabinSmellCopy(): Batch2FirstView {
  return {
    mainTitle: '沖縄本島の車内の臭いを、元から洗います',
    subtitle: '沖縄本島｜車内の臭い',
    highlightLine1: '車内の臭い',
    highlightLine2: '元から洗浄',
    subcatch: '沖縄本島の車内の臭いを、その日に洗います。',
    footerText: '沖縄本島の車内の臭いに出張します。',
    benefit: '車内の臭いを、シートと床の汚れごと洗い流します。',
  };
}

function urineCopy(label: string): Batch2FirstView {
  return {
    mainTitle: `${label}の車のおしっこを、座席から洗浄`,
    subtitle: `${label}｜車 おしっこ`,
    highlightLine1: '車のおしっこ',
    highlightLine2: '臭いとシミを除去',
    subcatch: `${label}の車のおしっこを、その日に洗います。`,
    footerText: `${label}の車のおしっこに出張します。`,
    benefit: '車のおしっこの臭いとシミを、座席から洗います。',
  };
}

function accidentCopy(label: string): Batch2FirstView {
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

function usedCarTobaccoCopy(): Batch2FirstView {
  return {
    mainTitle: '大阪の中古車タバコ臭を、内装から洗います',
    subtitle: '大阪｜中古車タバコ臭',
    highlightLine1: '中古車タバコ臭',
    highlightLine2: '内装から洗浄',
    subcatch: '大阪の中古車に残ったタバコ臭を、その日に洗います。',
    footerText: '大阪の中古車タバコ臭に出張します。',
    benefit: '中古車に残ったタバコ臭を、シートと天井から洗います。',
  };
}

export function resolveBatch2FirstView(
  regionId: string,
  slug: string,
  regionName: string,
): Batch2FirstView | null {
  const label = adsRegionLabel(regionName);
  if (slug === 'ac-nioi' && regionId === 'okinawa') return okinawaAcSmellCopy();
  if (slug === 'ac-nioi' && AC_SMELL_REGIONS.has(regionId)) return acSmellCopy(label);
  if (slug === 'kuruma-nioitori' && NIOITORI_REGIONS.has(regionId)) return smellRemovalCopy(label);
  if (slug === 'car-ac-cleaning' && CAR_AC_REGIONS.has(regionId)) return carAcCleaningCopy(label);
  if (slug === 'seat-cleaning' && regionId === 'fukuoka') return fukuokaSeatCopy();
  if (slug === 'shanai-nioi' && regionId === 'okinawa') return okinawaCabinSmellCopy();
  if (slug === 'oshikko' && URINE_REGIONS.has(regionId)) return urineCopy(label);
  if (slug === 'omorashi' && URINE_REGIONS.has(regionId)) return accidentCopy(label);
  if (slug === 'chuko-tabako' && regionId === 'osaka') return usedCarTobaccoCopy();
  return null;
}

const seatPrice = `座席1脚 税込${yen(CAR_PRICING.seatSingleBasic)}〜`;

export function batch2ExtraFaqs(regionId: string, slug: string): FAQItem[] {
  if (regionId === 'okinawa' && slug === 'ac-nioi') {
    return [
      {
        q: '車のエアコンが臭い、カビ臭いは洗えますか？',
        a: 'エアコンをつけたときに臭い、カビ臭い場合は、車内の洗浄とあわせて対応します。フィルターを替えただけでは残ることがあります。どこまで改善できるかは、現車を確認してからお伝えします。',
      },
    ];
  }
  if (regionId === 'okinawa' && slug === 'shanai-nioi') {
    return [
      {
        q: '車内の臭いは取れますか？',
        a: 'シートや床に残った汚れを洗って、車内の臭いを減らします。原因がいくつかあるときは、電話・LINE・フォームでご相談ください。完全に無臭になるとは限りません。',
      },
    ];
  }
  if (regionId === 'fukuoka' && slug === 'seat-cleaning') {
    return [
      {
        q: '車シートのクリーニングは業者に頼めますか？',
        a: `はい。福岡へ出張し、${seatPrice}から車シートをクリーニングします。布シートも革シートも、素材を見てから洗います。`,
      },
    ];
  }
  if (regionId === 'osaka' && slug === 'chuko-tabako') {
    return [
      {
        q: '中古車のタバコ臭は洗えますか？',
        a: '天井とシートに残ったタバコの臭いを洗って減らします。長く吸われていた車は、完全に無臭にならないことがあります。どこまで改善できるかは作業前にお伝えします。',
      },
    ];
  }
  if ((regionId === 'osaka' || regionId === 'aichi') && slug === 'omorashi') {
    return [
      {
        q: '車でおもらししたシートは洗えますか？',
        a: `はい。おもらしの臭いとシミを、座席の奥から洗います。乾いて見えなくても臭いが残ることがあります。${seatPrice}です。`,
      },
    ];
  }
  if ((regionId === 'osaka' || regionId === 'aichi') && slug === 'oshikko') {
    return [
      {
        q: '車のおしっこは座席から洗えますか？',
        a: 'はい。おしっこが染みた座席を、臭いとシミごと洗います。フロアまで飛んでいるときは、電話・LINE・フォームでご相談ください。',
      },
    ];
  }
  return [];
}
