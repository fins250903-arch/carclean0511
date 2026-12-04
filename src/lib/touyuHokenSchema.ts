import {
  CUSTODY_SENTENCE,
  DIRECT_ANSWER,
  TOUYU_HOKEN_HUB_PATH,
  TOUYU_STEPS,
  TOUYU_STEP_HEADING,
  TOUYU_STEP_LEAD,
  touyuFaqsFor,
  touyuHokenPath,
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
          name: '車内清掃の案内',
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
      name: `${prefecture.name}の灯油こぼし洗浄（お預かり）`,
      serviceType: '車内・荷室の灯油こぼし洗浄',
      description: `${prefecture.description} ${CUSTODY_SENTENCE}`,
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
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    },
    {
      '@type': 'HowTo',
      '@id': `${url}#howto`,
      name: `${prefecture.name}で${TOUYU_STEP_HEADING}`,
      description: `${DIRECT_ANSWER} ${TOUYU_STEP_LEAD}`,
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

export function buildTouyuHokenHubJsonLd(): Record<string, unknown>[] {
  const url = canonicalUrl(TOUYU_HOKEN_HUB_PATH);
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
          name: '車内清掃の案内',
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
      name: '灯油こぼしのお預かり｜車内清掃「特急便」',
      description:
        '北海道と沖縄を除く45都府県で、座席や荷室に灯油をこぼした車をお預かりし、工場で洗います。金額は写真を見てからご案内します。',
      inLanguage: 'ja-JP',
      breadcrumb: { '@id': `${url}#breadcrumb` },
    },
  ];
}
