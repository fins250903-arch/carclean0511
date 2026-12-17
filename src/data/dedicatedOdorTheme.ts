/**
 * Odor themes whose first half should stay on that one problem.
 * Osaka's live 匂い消し URL is odor-removal. ac-kusai is the same
 * air-conditioner page where it is still generated.
 * shanai-nioi and mold-odor stay on their own headings.
 */
const DEDICATED_ODOR_SLUGS = new Set([
  'ac-nioi',
  'ac-kusai',
  'kuruma-nioi-keshi',
  'odor-removal',
  'shanai-shoshu',
]);

export function isDedicatedOdorTheme(slug: string): boolean {
  return DEDICATED_ODOR_SLUGS.has(slug);
}
