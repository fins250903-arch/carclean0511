import assert from 'node:assert/strict';
import test from 'node:test';
import { SEAT_WASH_MID_HEADING, seatWashMidHeading } from './seatWashMidCta.ts';

test('seat wash pages use the stain heading and other themes do not', () => {
  assert.equal(SEAT_WASH_MID_HEADING, 'シートのシミ・黄ばみ、今日解決しましょう。');
  for (const slug of ['seat-senjo', 'seat-washing', 'seat-cleaning']) {
    assert.equal(seatWashMidHeading(slug), SEAT_WASH_MID_HEADING, slug);
  }
  for (const slug of ['shanai-nioi', 'vomit-cleaning', 'touyu-kobosi', 'interior-cleaning', 'ac-nioi']) {
    assert.equal(seatWashMidHeading(slug), undefined, slug);
  }
});
