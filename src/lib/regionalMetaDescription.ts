/**
 * Lengthen short regional meta descriptions with facts already published
 * on the site. Descriptions of 60 characters or more stay as they are.
 */

const MIN_LENGTH = 60;
const TARGET_LENGTH = 80;
const MAX_LENGTH = 120;

const PRICE_CLAUSE = '料金の目安は、洗浄1席 18,000円です。';
const ATTENDANCE_CLAUSE = '作業中、お客様の立ち会いは不要です。';
const HOURS_CLAUSE = 'お問い合わせの受付は24時間です。';

export type RegionalMetaKind = 'car' | 'truck' | 'bus' | 'kerosene';

export function regionalMetaKind(path: string): RegionalMetaKind {
  if (path.includes('/touyu') || path.includes('hoken')) return 'kerosene';
  if (path.includes('-truck')) return 'truck';
  if (path.includes('-bus') || path.includes('/bus-senmon')) return 'bus';
  return 'car';
}

function clausesFor(kind: RegionalMetaKind): readonly string[] {
  if (kind === 'truck' || kind === 'bus') return [ATTENDANCE_CLAUSE, HOURS_CLAUSE];
  if (kind === 'kerosene') return [HOURS_CLAUSE, ATTENDANCE_CLAUSE];
  return [PRICE_CLAUSE, ATTENDANCE_CLAUSE, HOURS_CLAUSE];
}

function alreadyStates(description: string, clause: string): boolean {
  if (clause === PRICE_CLAUSE) return description.includes('18,000');
  if (clause === ATTENDANCE_CLAUSE) return description.includes('立ち会い');
  return description.includes('24時間');
}

/** Append confirmed facts until the description is about 80–110 characters. */
export function extendShortRegionalDescription(description: string, path: string): string {
  if (description.length >= MIN_LENGTH) return description;
  let text = description;
  for (const clause of clausesFor(regionalMetaKind(path))) {
    if (text.length >= TARGET_LENGTH) break;
    if (alreadyStates(text, clause)) continue;
    const next = /[。！？]$/u.test(text) ? `${text}${clause}` : `${text}。${clause}`;
    if (next.length > MAX_LENGTH) continue;
    text = next;
  }
  return text;
}
