import type { FAQItem } from '@/data/seoData';
import { CAR_PRICING, SHIGA_TRAVEL_FEE_FROM, yen } from '@/data/pricingConstants';
import { TEL } from '@/lib/site';

/**
 * Owner-confirmed Shiga car-LP facts.
 * Cities are a subset of regionAreaData['滋賀県'] — do not add places.
 * The travel-fee answer must not name which cities pay the surcharge.
 */
const SHIGA_LISTED_CITIES = ['大津市', '草津市', '守山市', '彦根市', '長浜市', '高島市'] as const;

/** Replaces local-knowledge or volume claims on Shiga pages. */
export const SHIGA_ON_SITE_SENTENCE = '受付は365日24時間です。ご指定の駐車場で作業します。';

export const SHIGA_PAGE_FAQS: FAQItem[] = [
  {
    collapsed: true,
    q: '滋賀県のどこまで来てもらえますか？',
    a: `${SHIGA_LISTED_CITIES.join('・')}など、滋賀県ページに掲載しているエリアへ出張します。受付は365日24時間です。電話は${TEL}、LINEでも問い合わせできます。`,
  },
  {
    collapsed: true,
    q: '滋賀の出張費はいくらですか？',
    a: `地域により出張費（${yen(SHIGA_TRAVEL_FEE_FROM)}〜）が加算されます。加算になる地域は、電話${TEL}かLINEで確認してください。洗浄は1席${yen(CAR_PRICING.seatSingleBasic)}（税込）です。受付は365日24時間です。`,
  },
  {
    collapsed: true,
    q: '滋賀県での支払いは何が使えますか？',
    a: `現金かクレジットカードのみです。受付は365日24時間、電話${TEL}とLINEで問い合わせできます。`,
  },
  {
    collapsed: true,
    q: '駐車場やマンションでもできますか？',
    a: 'できます。作業車に発電機を積んでいます。コンセントが無いマンションの駐車場や青空駐車場でも作業できます。作業中、お客様の立ち会いは不要です。',
  },
];
