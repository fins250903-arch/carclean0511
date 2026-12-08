/**
 * Quality-score trial: shorter on-screen copy and three CTA blocks.
 * Only these four landing pages. Every other page stays on the long template.
 */
const SHORT_CTA_LP_KEYS = new Set([
  'osaka/vomit-cleaning',
  'osaka/odor-removal',
  'fukuoka/interior-cleaning',
  'chiba/interior-cleaning',
]);

export function isShortCtaLp(regionId: string, slug: string): boolean {
  return SHORT_CTA_LP_KEYS.has(`${regionId}/${slug}`);
}
