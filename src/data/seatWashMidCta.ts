/** Mid-page CTA heading for seat-wash landing pages. Other themes keep the odor heading. */
const SEAT_WASH_SLUGS = new Set(['seat-senjo', 'seat-washing', 'seat-cleaning']);

export const SEAT_WASH_MID_HEADING = 'シートのシミ・黄ばみ、今日解決しましょう。';

export function seatWashMidHeading(slug: string): string | undefined {
  return SEAT_WASH_SLUGS.has(slug) ? SEAT_WASH_MID_HEADING : undefined;
}
