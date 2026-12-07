import assert from 'node:assert/strict';
import test from 'node:test';
import {
  BUS_TWO_SEAT_FROM,
  CAR_PRICING,
  CAR_UNCHI_OUTO_WASH_ASIDE,
  TRUCK_PRICING,
  CAR_ATTENDANCE_LINE,
  TRUCK_SPILL_BED_BENEFIT,
  busTwoSeatPriceLabel,
  carFirstViewPriceClasses,
  carFirstViewPriceMain,
  carFvPriceHookSub,
  carUnchiOutoWashPrices,
  truckCabPriceSummary,
  truckPageBenefit,
  withCarAttendance,
  yen,
} from './pricingConstants.ts';

test('whole-car first-view prices use 〜 and the middle dot', () => {
  assert.equal(carFirstViewPriceMain(), `洗浄1席 ${yen(CAR_PRICING.seatSingleBasic)}`);
  assert.equal(
    carFirstViewPriceClasses(),
    `軽${yen(CAR_PRICING.lightBasic)}〜・普通${yen(CAR_PRICING.regularBasic)}〜・大型${yen(CAR_PRICING.largeBasic)}〜`,
  );
  assert.equal(
    carFvPriceHookSub(),
    `${carFirstViewPriceClasses()}｜税込・出張費エリア無料`,
  );
  assert.equal(
    carFvPriceHookSub('大阪府', '大阪府'),
    `${carFirstViewPriceClasses()}｜大阪府へ出張費エリア無料`,
  );
  assert.equal(carFvPriceHookSub('熊本県', '熊本県'), `${carFirstViewPriceClasses()}｜税込`);
});

test('unchi and outo wash uses the published totals without a tilde or 消臭セット', () => {
  const line = carUnchiOutoWashPrices();
  assert.equal(
    line,
    `ウンチ・嘔吐 洗浄：軽${yen(CAR_PRICING.lightUnchiOutoWash)}・普通${yen(CAR_PRICING.regularUnchiOutoWash)}・大型${yen(CAR_PRICING.largeUnchiOutoWash)}`,
  );
  assert.equal(line.includes('〜'), false);
  assert.equal(line.includes('消臭セット'), false);
  assert.equal(CAR_UNCHI_OUTO_WASH_ASIDE, '（基本料金＋追加洗浄料金）');
  assert.equal(CAR_PRICING.lightUnchiOutoWash, 26_000);
  assert.equal(CAR_PRICING.regularUnchiOutoWash, 32_000);
  assert.equal(CAR_PRICING.largeUnchiOutoWash, 42_000);
});

test('truck and bus summaries use the published table, and the truck benefit is added once', () => {
  assert.equal(
    truckCabPriceSummary(),
    `2t ${yen(TRUCK_PRICING.ton2Cab)} / 4t ${yen(TRUCK_PRICING.ton4Cab)} / 10t ${yen(TRUCK_PRICING.ton10Cab)}`,
  );
  assert.equal(truckCabPriceSummary().includes('45,000'), false);
  assert.equal(BUS_TWO_SEAT_FROM, 22_000);
  assert.equal(busTwoSeatPriceLabel(), '2連席1区画 22,000円〜');
  assert.equal(truckPageBenefit(), TRUCK_SPILL_BED_BENEFIT);
  assert.equal(
    truckPageBenefit('トラックの臭いを、キャビンごと洗って消します。'),
    `トラックの臭いを、キャビンごと洗って消します。${TRUCK_SPILL_BED_BENEFIT}`,
  );
  assert.equal(truckPageBenefit(TRUCK_SPILL_BED_BENEFIT), TRUCK_SPILL_BED_BENEFIT);
});

test('passenger-car attendance line is appended once and is not the truck line', () => {
  assert.equal(CAR_ATTENDANCE_LINE, '作業中、お客様の立ち会いは不要です。');
  assert.equal(
    withCarAttendance('車内で吐いた臭いを、その日のうちに洗い流します。'),
    `車内で吐いた臭いを、その日のうちに洗い流します。${CAR_ATTENDANCE_LINE}`,
  );
  assert.equal(withCarAttendance(CAR_ATTENDANCE_LINE), CAR_ATTENDANCE_LINE);
  assert.equal(CAR_ATTENDANCE_LINE.includes(TRUCK_SPILL_BED_BENEFIT), false);
});
