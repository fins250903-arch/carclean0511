import assert from 'node:assert/strict';
import test from 'node:test';
import { INQUIRY_ENDPOINT, INQUIRY_SUBJECT } from './inquiryForm.ts';
import { inquirySubmitEvent } from './inquiryTracking.ts';
import {
  AREA_OPTIONS,
  RESERVE_EMAIL_COPY,
  RESERVE_EMAIL_SUBJECT,
  RESERVE_FORM_LINE,
  RESERVE_FORM_LOCATION,
  RESERVE_PAGE_PATH,
  SOIL_OPTIONS,
  buildReserveNote,
  reserveInquiryPayload,
  reserveLineUrl,
  reservePayload,
  reserveReceipt,
  submitReserveInquiry,
  validateReserve,
  type ReserveDraft,
} from './reserveForm.ts';

const ready: ReserveDraft = {
  vehicleClass: 'sedan',
  model: 'プリウス',
  date: '2026-10-25',
  slot: 'am',
  name: '山田',
  postal: '５３０0001',
  phone: '09012345678',
  soils: ['嘔吐'],
  areas: ['後部座席'],
  power: 'OK',
  water: 'NO',
  doors: 'OK',
  parking: 'NO',
  purposes: ['お見積り', 'ご依頼希望'],
  requests: '作業できる曜日\n・午前中を希望',
};

test('a normal request keeps every site check inside the LINE limit', () => {
  const note = buildReserveNote(ready);
  assert.equal(encodeURIComponent(note).length <= 800, true);
  assert.match(note, /車種: プリウス/);
  assert.match(note, /日時: 2026-10-25 午前/);
  assert.match(note, /郵便: 530-0001/);
  assert.match(note, /電話: 090-1234-5678/);
  assert.match(note, /電源: OK/);
  assert.match(note, /水: NO/);
  assert.match(note, /ドア全開: OK/);
  assert.match(note, /作業車: NO/);
  assert.match(note, /【お問合わせ】/);
  assert.match(note, /内容: お見積り/);
  assert.match(note, /要望:\n・作業できる曜日/);
  const url = reserveLineUrl(ready);
  assert.match(url, /^https:\/\/line\.me\/R\/oaMessage\/%40648itxlw\/\?/);
});

test('selecting every option still keeps phone, power, and parking', () => {
  const note = buildReserveNote({
    ...ready,
    vehicleClass: 'minivan',
    model: 'アルファードハイブリッドエグゼクティブラウンジ',
    name: '山田太郎山田太郎山田太郎',
    soils: [...SOIL_OPTIONS],
    areas: [...AREA_OPTIONS],
    purposes: ['お見積り', '作業対応相談', 'ご依頼希望'],
    requests: Array.from({ length: 12 }, (_, index) => `ご要望${index}は長い文章です。作業日と場所と汚れの様子を詳しく書きます。`).join('\n'),
  });
  assert.equal(encodeURIComponent(note).length <= 800, true);
  assert.match(note, /電話: 090-1234-5678/);
  assert.match(note, /電源: OK/);
  assert.match(note, /ドア全開: OK/);
  assert.match(note, /作業車: NO/);
});

test('only a name and phone are required', () => {
  const minimal = validateReserve(
    {
      ...ready,
      vehicleClass: '',
      model: '',
      date: '',
      slot: '',
      postal: '',
      soils: [],
      areas: [],
      power: '',
      water: '',
      doors: '',
      parking: '',
      purposes: [],
      requests: '・',
    },
    '2026-10-20',
  );
  assert.deepEqual(minimal, {});
  const note = buildReserveNote({
    ...ready,
    vehicleClass: '',
    model: '',
    date: '',
    slot: '',
    postal: '',
    soils: [],
    areas: [],
    power: '',
    water: '',
    doors: '',
    parking: '',
    purposes: [],
    requests: '・',
  });
  assert.match(note, /名前: 山田/);
  assert.match(note, /電話: 090-1234-5678/);
  assert.equal(note.includes('車種:'), false);
  assert.equal(note.includes('郵便:'), false);
  assert.equal(note.includes('内容:'), false);
  assert.equal(note.includes('要望:'), false);

  const typed = validateReserve({ ...ready, model: 'ルーミー', purposes: [], requests: '' }, '2026-10-20');
  assert.equal(typed.model, undefined);
  assert.match(buildReserveNote({ ...ready, model: 'ルーミー', purposes: [], requests: '' }), /車種: ルーミー（セダン）/);
  const short = buildReserveNote({
    ...ready,
    purposes: ['作業対応相談'],
    requests: '夕方希望',
  });
  assert.match(short, /内容: 作業対応相談/);
  assert.match(short, /要望:\n・夕方希望/);
  const tiny = buildReserveNote({
    ...ready,
    vehicleClass: '',
    model: '',
    date: '',
    slot: '',
    postal: '',
    soils: [],
    areas: [],
    power: '',
    water: '',
    doors: '',
    parking: '',
    purposes: ['作業対応相談'],
    requests: '夕方希望',
  });
  assert.match(tiny, /内容: 作業対応相談/);
  assert.match(tiny, /要望:\n・夕方希望/);
  assert.match(tiny, /そのまま送信してください/);

  const past = validateReserve({ ...ready, date: '2026-10-01' }, '2026-10-20');
  assert.equal(typeof past.date, 'string');
  const missing = validateReserve({ ...ready, name: '', phone: '' }, '2026-10-20');
  assert.equal(typeof missing.name, 'string');
  assert.equal(typeof missing.phone, 'string');
  assert.equal(missing.vehicleClass, undefined);
});

test('the reserve post keeps reservePayload fields and uses the reserve-page subject', () => {
  const base = reservePayload(ready);
  const sent = reserveInquiryPayload(ready);
  assert.deepEqual(Object.keys(sent), Object.keys(base));
  assert.equal(sent._subject, RESERVE_EMAIL_SUBJECT);
  assert.equal(sent._subject, '【車内清掃】予約ページ（LINE）');
  assert.equal(INQUIRY_SUBJECT, '【車内清掃】お問い合わせ');
  assert.notEqual(sent._subject, INQUIRY_SUBJECT);
  assert.equal(sent['その他ご要望'].startsWith(`${RESERVE_FORM_LINE}\n`), true);
  assert.match(sent['その他ご要望'], /・作業できる曜日/);
  assert.equal(sent['お名前'], base['お名前']);
  assert.equal(sent['電話番号'], base['電話番号']);
  assert.equal(sent['車種'], base['車種']);
  assert.equal(INQUIRY_ENDPOINT.includes('formspree'), false);
  assert.equal(INQUIRY_ENDPOINT.includes('info@insbs.net'), true);
});

test('a successful FormSubmit response is the only success and names reserve_form', async () => {
  let posted = '';
  const result = await submitReserveInquiry(ready, async (url, init) => {
    assert.equal(url, INQUIRY_ENDPOINT);
    posted = String(init?.body);
    return new Response(JSON.stringify({ success: 'true' }), { status: 200 });
  });
  assert.equal(result.ok, true);
  const body = JSON.parse(posted) as Record<string, string>;
  assert.deepEqual(Object.keys(body), Object.keys(reservePayload(ready)));
  assert.equal(body._subject, RESERVE_EMAIL_SUBJECT);
  assert.notEqual(body._subject, INQUIRY_SUBJECT);
  assert.match(body['その他ご要望'], new RegExp(`^${RESERVE_FORM_LINE.replace(/[()]/g, '\\$&')}`));
  const event = inquirySubmitEvent(RESERVE_FORM_LOCATION, `${RESERVE_PAGE_PATH}?tel=09012345678`);
  assert.equal(event.event, 'inquiry_submit');
  assert.equal(event.form_location, 'reserve_form');
  assert.equal(event.page_path, '/reserve/');
  const receipt = reserveReceipt(result.ok, ready);
  assert.equal(receipt.showLineButton, true);
  assert.equal(receipt.showEmailCopy, true);
  assert.equal(receipt.emailCopyText, RESERVE_EMAIL_COPY);
  assert.match(receipt.lineUrl, /^https:\/\/line\.me\/R\/oaMessage\//);
});

test('a failed FormSubmit response still offers LINE and hides the email copy', async () => {
  const result = await submitReserveInquiry(ready, async () => {
    return new Response(JSON.stringify({ success: false }), { status: 200 });
  });
  assert.equal(result.ok, false);
  const receipt = reserveReceipt(result.ok, ready);
  assert.equal(receipt.showLineButton, true);
  assert.equal(receipt.showEmailCopy, false);
  assert.equal(receipt.emailCopyText, '');
  assert.equal(receipt.emailCopyText.includes('メール'), false);
  assert.match(receipt.lineUrl, /^https:\/\/line\.me\/R\/oaMessage\//);
  assert.equal(receipt.note, buildReserveNote(ready));
});

test('a network failure is not a success and does not mention a confirmation mail', async () => {
  const result = await submitReserveInquiry(ready, async () => {
    throw new Error('offline');
  });
  assert.equal(result.ok, false);
  if (!result.ok) assert.equal(result.reason, 'network');
  const receipt = reserveReceipt(false, ready);
  assert.equal(receipt.showLineButton, true);
  assert.equal(receipt.showEmailCopy, false);
  assert.equal(receipt.emailCopyText.includes('確認'), false);
});
