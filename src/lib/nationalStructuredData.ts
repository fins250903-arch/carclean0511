import { buildAioContentFaqs } from '@/data/aioKeywordContent';
import { filterIndexableRegions } from '@/data/noindexRegions';
import { CAR_PRICING, carFirstViewPriceClasses, yen } from '@/data/pricingConstants';
import { regions } from '@/data/regions';
import { dedupeFaqItems, serviceData, type FAQItem } from '@/data/seoData';
import { buildDisplayedFaqs, buildFaqPageJsonLd } from '@/lib/seo';
import {
  buildOperatorPostalAddress,
  ORGANIZATION_LOGO_URL,
  ORGANIZATION_SAME_AS,
} from '@/lib/structuredDataConstants';
import { OPERATOR, SITE_URL, STORE_NAME, TEL, canonicalUrl } from '@/lib/site';

/** Shown in place of any prefecture or city name. */
const NATIONAL_LABEL = '地域密着';

/**
 * Owner-confirmed power sentence for /aio/.
 * The comma is intentional. Region pages keep the period form in powerPolicy.
 * The bring-in fee stays 5,000円.
 */
const NATIONAL_POWER_WORDING =
  '外部電源持込可能（別途費用）、コンセントの無いところでも作業可能です';

const NATIONAL_POWER_ANSWER =
  `${NATIONAL_POWER_WORDING}。持込費用は5,000円です。現場にコンセントがある場合は、そちらも使えます。`;

const NATIONAL_HOURS_FAQ: FAQItem = {
  q: '受付は何時でもできますか？',
  a: '受付は365日24時間です。夜中や朝早くでも、お電話かLINEでご相談ください。伺える時間は空き次第ですので、まずはお電話ください。',
};

const NATIONAL_CONTACT_FAQ: FAQItem = {
  q: '電話番号とLINEは、どの地域からでも同じですか？',
  a: `電話番号 ${TEL} とLINEは全国共通です。どの地域からでも同じ窓口でご案内します。`,
};

/**
 * One /aio/ FAQ for the factory-custody kerosene service.
 * Do not add prefecture counts or Kumamoto. areaServed stays the indexable set.
 */
export const NATIONAL_TOUYU_FAQ: FAQItem = {
  q: '灯油を車内にこぼしたとき、車両保険は使えますか？',
  a: '灯油を車内にこぼした場合、車両保険を使うときは、代車と入れ替えて工場でお預かり洗浄できます。保険会社への申請の書類や連絡はすべて代行します。',
};

function applyNationalConfirmedFacts(faqs: FAQItem[]): FAQItem[] {
  const adjusted = faqs.map((faq) => {
    if (faq.q.includes('水道や電源')) {
      return { ...faq, a: NATIONAL_POWER_ANSWER };
    }
    return faq;
  });

  const text = adjusted.map((faq) => `${faq.q}\n${faq.a}`).join('\n');
  const extras: FAQItem[] = [];
  if (!text.includes('受付は365日24時間')) extras.push(NATIONAL_HOURS_FAQ);
  if (!text.includes(TEL) || !text.includes('全国共通') || !text.includes('同じ窓口')) {
    extras.push(NATIONAL_CONTACT_FAQ);
  }
  if (!text.includes(NATIONAL_POWER_WORDING)) {
    extras.push({
      q: 'コンセントが無い場所でも作業できますか？',
      a: NATIONAL_POWER_ANSWER,
    });
  }
  return dedupeFaqItems([...adjusted, ...extras]);
}

/** FAQ items rendered on /aio/. FAQPage JSON-LD must use this same list. */
export function buildNationalPageFaqs(): FAQItem[] {
  const faqs = applyNationalConfirmedFacts(buildDisplayedFaqs({
    niche: 'car',
    regionName: NATIONAL_LABEL,
    extraFaqs: buildAioContentFaqs(NATIONAL_LABEL),
    omitPlaceNames: true,
  }));
  if (faqs.some((faq) => faq.q === NATIONAL_TOUYU_FAQ.q)) return faqs;
  return [...faqs, NATIONAL_TOUYU_FAQ];
}

/** AI-search landing page. `/` stays the Osaka LP entry. */
const HOME_URL = canonicalUrl('/aio');

/**
 * Prefectures that have an indexable region landing page.
 * Same set as the sitemap and llms.txt. Kumamoto is excluded.
 */
function servedPrefectureAreas(): { '@type': 'AdministrativeArea'; name: string }[] {
  return filterIndexableRegions(regions).map((region) => ({
    '@type': 'AdministrativeArea',
    name: region.name,
  }));
}

/**
 * Homepage JSON-LD. No self-served ratings.
 * areaServed lists served prefectures. The LocalBusiness address is the
 * Okayama headquarters from OPERATOR. Other fields stay free of place names.
 * Regional LPs keep their own structured data.
 */
export function buildNationalJsonLd(): Record<string, unknown>[] {
  const sameAs = ORGANIZATION_SAME_AS.filter((url) => !url.includes('/blog/'));

  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: STORE_NAME,
    url: HOME_URL,
    telephone: OPERATOR.telephone,
    logo: ORGANIZATION_LOGO_URL,
    sameAs,
  };

  const localBusiness = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#localbusiness`,
    name: STORE_NAME,
    url: HOME_URL,
    telephone: OPERATOR.telephone,
    image: `${SITE_URL}/images/fv-passenger-hero.png`,
    logo: ORGANIZATION_LOGO_URL,
    description:
      '地域密着の出張車内クリーニングです。嘔吐、臭い、シミ、ペットの毛、食べこぼしを、ご指定の駐車場で洗浄・消臭します。',
    priceRange: `¥${CAR_PRICING.seatSingleBasic.toLocaleString('ja-JP')}〜`,
    paymentAccepted: [...OPERATOR.paymentAccepted],
    address: buildOperatorPostalAddress(),
    areaServed: servedPrefectureAreas(),
    parentOrganization: { '@id': `${SITE_URL}/#organization` },
    sameAs,
  };

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: HOME_URL,
    name: STORE_NAME,
    inLanguage: 'ja-JP',
    publisher: { '@id': `${SITE_URL}/#organization` },
  };

  const service = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${HOME_URL}#service`,
    name: `${NATIONAL_LABEL}の出張車内クリーニング`,
    serviceType: '車内クリーニング・消臭洗浄',
    description:
      '地域密着の出張車内クリーニングです。嘔吐、うんち、臭い、灯油こぼし、シミ、ペットの毛、食べこぼしを、ご指定の駐車場で洗浄・消臭します。エリアにより出張費が発生する場合があります。',
    provider: { '@id': `${SITE_URL}/#localbusiness` },
    areaServed: servedPrefectureAreas(),
    offers: {
      '@type': 'OfferCatalog',
      name: '車内クリーニングメニュー',
      itemListElement: serviceData.map((item) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: item.name,
          description: item.description,
        },
        price: String(item.price),
        priceCurrency: 'JPY',
      })),
    },
    additionalProperty: [
      {
        '@type': 'PropertyValue',
        name: '料金目安',
        value: `洗浄1席 ${yen(CAR_PRICING.seatSingleBasic)}／${carFirstViewPriceClasses()}（税込）`,
      },
      {
        '@type': 'PropertyValue',
        name: '出張費',
        value: 'エリアにより出張費が発生する場合があります',
      },
    ],
  };

  return [organization, localBusiness, website, service, buildFaqPageJsonLd(buildNationalPageFaqs())];
}
