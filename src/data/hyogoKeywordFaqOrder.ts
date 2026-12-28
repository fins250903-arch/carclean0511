import type { FAQItem } from './seoData';

/** First five questions for the four Hyogo keyword pages named by the owner. */
export const HYOGO_KEYWORD_FAQ_HEAD: Record<string, readonly string[]> = {
  'interior-cleaning': [
    '車内クリーニングの料金相場はいくらですか？保険は使えますか？',
    '洗浄1席と車内全体の違いは？',
    '車内クリーニングのおすすめは？自分でやる・ディーラー・出張専門のどれ？',
    '施工後すぐに車を使えますか？',
    'マンションの駐車場でも来てくれますか？',
  ],
  'shanai-nioi': [
    '車内のにおいの取り方で、自分でやる順番は？',
    '消臭スプレーを使っても臭いが戻るのはなぜ？',
    '市販の消臭スプレーと何が違うのですか？',
    '完全に無臭になりますか？',
    'たばこのヤニ臭い車内は、自分で落とせますか？プロは何をする？',
  ],
  'vomit-cleaning': [
    '車内で嘔吐した時、業者が来るまでに自分で何をすればいいですか？',
    '嘔吐した直後、自分でやってはいけないことは？',
    '車内嘔吐の臭いは自分で完全に消せますか？',
    '嘔吐から4日以上経っても、プロ洗浄で改善できますか？',
    '車内嘔吐や灯油こぼしで車両保険は使えますか？等級は下がりますか？',
  ],
  'seat-washing': [
    '車のシートのシミの落とし方は？自分でやる限界とプロの境界は？',
    '布シートと革シートで違いますか？',
    '洗浄1席と車内全体の違いは？',
    '100℃スチーム洗浄は除菌に効果がありますか？',
    '施工後すぐに車を使えますか？',
  ],
};

export function hyogoKeywordFaqHead(regionId: string, kwSlug: string): readonly string[] | undefined {
  if (regionId !== 'hyogo') return undefined;
  return HYOGO_KEYWORD_FAQ_HEAD[kwSlug];
}

/**
 * Move the named questions to the front. Remaining questions keep their original order.
 * Missing questions are left out; the caller decides whether to substitute.
 */
export function reorderFaqsByQuestions(faqs: FAQItem[], headQuestions: readonly string[]): FAQItem[] {
  const remaining = [...faqs];
  const head: FAQItem[] = [];
  for (const question of headQuestions) {
    const index = remaining.findIndex((faq) => faq.q === question);
    if (index < 0) continue;
    head.push(remaining.splice(index, 1)[0]!);
  }
  return [...head, ...remaining];
}

export function reorderHyogoKeywordFaqs(regionId: string, kwSlug: string, faqs: FAQItem[]): FAQItem[] {
  const head = hyogoKeywordFaqHead(regionId, kwSlug);
  if (!head) return faqs;
  return reorderFaqsByQuestions(faqs, head);
}
