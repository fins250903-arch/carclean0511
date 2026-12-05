import {
  CUSTODY_SENTENCE,
  INSURANCE_ONLY_SENTENCE,
  TOUYU_HOKEN_HUB_PATH,
  TOUYU_PREFECTURES,
  TOUYU_STEPS,
  TOUYU_STEP_HEADING,
  TOUYU_STEP_LEAD,
  touyuFaqsFor,
  touyuHokenPath,
  touyuHubFaqs,
  type TouyuPrefecture,
} from '../data/touyuHoken.ts';
import { ORGANIZATION_LOGO_URL } from './structuredDataConstants.ts';
import { canonicalUrl, SITE_URL, STORE_NAME, TEL } from './site.ts';

const ORGANIZATION_ID = `${SITE_URL}/#organization`;

/**
 * JSON-LD for one prefecture page.
 * Service.areaServed is that prefecture only. No address, geo, offers, or price.
 * FAQ answers are the same strings rendered in the page.
 */
export function buildTouyuHokenJsonLd(prefecture: TouyuPrefecture): Record<string, unknown>[] {
  const url = canonicalUrl(touyuHokenPath(prefecture.id));
  const faqs = touyuFaqsFor(prefecture);

  return [
    {
      '@type': 'Organization',
      '@id': ORGANIZATION_ID,
      name: STORE_NAME,
      url: canonicalUrl('/'),
      telephone: TEL,
      logo: ORGANIZATION_LOGO_URL,
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: canonicalUrl('/'),
      name: STORE_NAME,
      inLanguage: 'ja-JP',
      publisher: { '@id': ORGANIZATION_ID },
    },
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: prefecture.title,
      description: prefecture.description,
      inLanguage: 'ja-JP',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${url}#service` },
      mainEntity: { '@id': `${url}#faq` },
      breadcrumb: { '@id': `${url}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: '車内清掃',
          item: canonicalUrl('/aio/'),
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: '灯油こぼしのお預かり',
          item: canonicalUrl(TOUYU_HOKEN_HUB_PATH),
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: prefecture.name,
          item: url,
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: `${prefecture.name}で車両保険を使う灯油こぼし洗浄`,
      serviceType: '車両保険を使う車内・荷室の灯油こぼし洗浄',
      description: `${prefecture.description} ${CUSTODY_SENTENCE} ${INSURANCE_ONLY_SENTENCE}`,
      url,
      areaServed: {
        '@type': 'AdministrativeArea',
        name: prefecture.name,
      },
      provider: { '@id': ORGANIZATION_ID },
    },
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: faqEntities(faqs),
    },
    {
      '@type': 'HowTo',
      '@id': `${url}#howto`,
      name: `${prefecture.name}で${TOUYU_STEP_HEADING}`,
      description: TOUYU_STEP_LEAD,
      step: TOUYU_STEPS.map((step, index) => ({
        '@type': 'HowToStep',
        position: index + 1,
        name: step.name,
        text: step.text,
        url: `${url}#step-${index + 1}`,
      })),
    },
  ];
}

function faqEntities(faqs: { q: string; a: string }[]): Record<string, unknown>[] {
  return faqs.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a,
    },
  }));
}

export function buildTouyuHokenHubJsonLd(): Record<string, unknown>[] {
  const url = canonicalUrl(TOUYU_HOKEN_HUB_PATH);
  const faqs = touyuHubFaqs();
  return [
    {
      '@type': 'Organization',
      '@id': ORGANIZATION_ID,
      name: STORE_NAME,
      url: canonicalUrl('/'),
      telephone: TEL,
      logo: ORGANIZATION_LOGO_URL,
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: '車内清掃',
          item: canonicalUrl('/aio/'),
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: '灯油こぼしのお預かり',
          item: url,
        },
      ],
    },
    {
      '@type': 'CollectionPage',
      '@id': `${url}#webpage`,
      url,
      name: '車両保険を使って洗う灯油こぼし｜車内清掃「特急便」',
      description: `北海道と沖縄を除く45都府県で、車両保険を使って座席や荷室の灯油を工場で洗います。費用は状況で変わるので、電話・LINE・フォームでご相談ください。 ${INSURANCE_ONLY_SENTENCE}`,
      inLanguage: 'ja-JP',
      breadcrumb: { '@id': `${url}#breadcrumb` },
      about: { '@id': `${url}#service` },
      mainEntity: { '@id': `${url}#list` },
    },
    {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: '車両保険を使って洗う灯油こぼし',
      serviceType: '車両保険を使う車内・荷室の灯油こぼし洗浄',
      description: `${CUSTODY_SENTENCE} ${INSURANCE_ONLY_SENTENCE}`,
      url,
      areaServed: TOUYU_PREFECTURES.map((prefecture) => ({
        '@type': 'AdministrativeArea',
        name: prefecture.name,
      })),
      provider: { '@id': ORGANIZATION_ID },
    },
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: faqEntities(faqs),
    },
    {
      '@type': 'ItemList',
      '@id': `${url}#list`,
      name: '灯油こぼしのお預かり',
      numberOfItems: TOUYU_PREFECTURES.length,
      itemListElement: TOUYU_PREFECTURES.map((prefecture, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: prefecture.name,
        url: canonicalUrl(touyuHokenPath(prefecture.id)),
      })),
    },
  ];
}
