/**
 * Where the Dialogflow messenger may appear.
 *
 * Passenger-car landing pages for Osaka, Fukuoka, and Miyagi only.
 * Truck and bus pages, including /regions/{id}-truck|bus and bus-senmon,
 * stay without the widget. Other prefectures, the blog, and /aio/ do too.
 */
import { AD_KEYWORD_PAGES } from '@/data/adKeywordPages';
import { osakaSubRegions } from '@/data/regionCustomization';
import { ALL_SUBAREA_PATHS } from '@/data/regionSubareas';
import { areaRedirectTarget, keywordPageIsLive, keywordRedirectTarget } from '@/data/consolidationPolicy';

export const CHAT_REGION_IDS = ['osaka', 'fukuoka', 'miyagi'] as const;

/** Keyword slug that is a bus landing page, not a passenger-car page. */
const BUS_KEYWORD_SLUGS = new Set(['bus-senmon']);

function normalizePath(pathname: string): string {
  const noHash = pathname.split('#')[0] ?? '';
  const noQuery = noHash.split('?')[0] ?? '';
  if (noQuery === '' || noQuery === '/') return '/';
  return noQuery.endsWith('/') ? noQuery.slice(0, -1) : noQuery;
}

function isTruckOrBusSlug(slug: string): boolean {
  return slug.endsWith('-truck') || slug.endsWith('-bus') || BUS_KEYWORD_SLUGS.has(slug);
}

/**
 * True when this URL is a passenger-car page for Osaka, Fukuoka, or Miyagi.
 * Accepts paths with or without a trailing slash.
 */
export function isPassengerCarChatPath(pathname: string): boolean {
  const path = normalizePath(pathname);
  const match = path.match(/^\/regions\/(osaka|fukuoka|miyagi)(?:\/([^/]+))?(?:\/([^/]+))?$/);
  if (!match) return false;
  const segment = match[2];
  const nested = match[3];
  if (!segment) return true;
  if (segment === 'touyu-hoken') return false;
  if (nested) {
    if (segment !== 'area') return false;
    return !isTruckOrBusSlug(nested);
  }
  return !isTruckOrBusSlug(segment);
}

/**
 * Built passenger-car URLs that still include the chat launcher.
 * Redirected aliases and truck/bus variants are omitted because those
 * HTML files are not generated.
 */
export function passengerCarChatPaths(): string[] {
  const paths = new Set<string>();
  for (const regionId of CHAT_REGION_IDS) {
    paths.add(`/regions/${regionId}/`);
    for (const page of AD_KEYWORD_PAGES) {
      if (BUS_KEYWORD_SLUGS.has(page.slug)) continue;
      if (!keywordPageIsLive(regionId, page.slug)) continue;
      if (keywordRedirectTarget(regionId, page.slug)) continue;
      paths.add(`/regions/${regionId}/${page.slug}/`);
    }
  }
  for (const sub of osakaSubRegions) {
    if (areaRedirectTarget('osaka', sub.id, 'car')) continue;
    paths.add(`/regions/osaka/${sub.id}/`);
  }
  for (const { regionId, subarea } of ALL_SUBAREA_PATHS) {
    if (!(CHAT_REGION_IDS as readonly string[]).includes(regionId)) continue;
    if (areaRedirectTarget(regionId, subarea.id, 'car')) continue;
    paths.add(`/regions/${regionId}/area/${subarea.id}/`);
  }
  return [...paths].sort();
}
