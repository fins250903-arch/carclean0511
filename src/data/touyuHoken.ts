import { regions } from './regions.ts';

/**
 * Factory pickup pages for kerosene spilled in the cabin or cargo area.
 * Hokkaido and Okinawa are intentionally absent.
 * Copy is original to this site. Do not import price tables here.
 */

export const TOUYU_HOKEN_SLUG = 'touyu-hoken';
export const TOUYU_HOKEN_HUB_PATH = '/touyu-hoken/';

/** Owner-confirmed fact. No extra loaner conditions are stated. */
export const LOANER_LINE = '代車と入替で、お車をお預かり';

export const CUSTODY_SENTENCE =
  '代車と入れ替えてお車をお預かりします。自社の施工スタッフが受け取り、自社の工場で座席と荷室を洗ってからお返しします。';

/**
 * Owner-confirmed limit for the factory-custody service.
 * Softer than a refusal: custody is not recommended without 車両保険.
 */
export const INSURANCE_ONLY_SENTENCE =
  '車両保険を使う場合のみ、代車と入れ替えてお車をお預かりします。車両保険を使わない場合は、お預かり洗浄はおすすめしません。';

export const INSURANCE_ONLY_QUESTION = '車両保険を使わない場合も、お預かり洗浄はおすすめですか？';

export const TOUYU_HOURS_QUESTION = '受付はいつできますか？';

/** No arrival time. When a crew can come is not stated. */
export const TOUYU_HOURS_ANSWER = '受付は365日24時間です。';

export const DIRECT_QUESTION = '車内や荷室に灯油をこぼしたら、車両保険は使えますか？';

export const DIRECT_ANSWER =
  '契約内容によっては、車両保険の対象になる場合があります。必ず対象になるとは限りません。等級が下がる場合（1等級ダウンになる場合など）や、免責があるかどうかは、ご契約の保険会社か代理店にご確認ください。';

export const COST_QUESTION = '費用は、なぜこのページに金額が無いのですか？';

export const COST_ANSWER =
  'こぼれた量や、座席・床・荷室のどこまで染みたかで作業が変わるためです。金額の表は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。';

export const DOCS_QUESTION = '保険会社への申請は？';

export const DOCS_ANSWER = '保険会社への申請の書類や連絡は、すべて代行いたします。';

export const JUDGMENT_QUESTION = '車両保険を使う前に、何を確認すればよいですか？';

export const JUDGMENT_ANSWER =
  '車両保険での対象になるか、等級が下がるか、免責があるかを、ご加入の保険会社か代理店に確認してください。';

export type TouyuFaq = { q: string; a: string };

export const TOUYU_SHARED_FAQS: readonly TouyuFaq[] = [
  { q: DIRECT_QUESTION, a: DIRECT_ANSWER },
  { q: INSURANCE_ONLY_QUESTION, a: INSURANCE_ONLY_SENTENCE },
  { q: COST_QUESTION, a: COST_ANSWER },
  { q: DOCS_QUESTION, a: DOCS_ANSWER },
  { q: JUDGMENT_QUESTION, a: JUDGMENT_ANSWER },
  {
    q: '灯油以外のにおいも、このページから頼めますか？',
    a: '嘔吐、ペット、タバコなどの清掃は、通常の車内清掃のページからご相談ください。',
  },
  {
    q: '受け取ったその場で洗ってもらえますか？',
    a: 'このページの灯油洗浄は、代車と入れ替えてお車をお預かりし、自社の工場で行います。受け取った場所では洗いません。',
  },
  {
    q: '灯油のにおいが強い車に、このあと乗ってもよいですか？',
    a: 'においが強いあいだは、気分が悪くなることがあります。火のそばには置かないでください。ご自身で落とす手順はご案内していません。洗いは、お預かりした工場で行います。',
  },
  { q: TOUYU_HOURS_QUESTION, a: TOUYU_HOURS_ANSWER },
];

export type TouyuStep = { name: string; text: string };

export const TOUYU_STEPS: readonly TouyuStep[] = [
  {
    name: 'お預かり',
    text: '代車と入れ替えてお車をお預かりします。自社の施工スタッフが受け取ります。',
  },
  {
    name: '内装・カーペットの取り外し',
    text: '座席まわりと床のカーペットを外し、灯油がどこまで染みているかを見ます。',
  },
  {
    name: '洗浄・脱臭',
    text: '染みた灯油を工場で洗い、残っているにおいを落とす作業をします。',
  },
  {
    name: '乾燥',
    text: '洗った床材やシートを乾かします。乾く時間は染み方によって変わります。',
  },
  {
    name: '組付け',
    text: '外したカーペットや内装を、元の位置に戻します。',
  },
  {
    name: 'ご返却',
    text: '仕上がりを確認し、お車をお返しします。',
  },
];

export const TOUYU_STEP_HEADING = '工程目安';

export const TOUYU_STEP_LEAD =
  '6工程です。';

export const TOUYU_BENEFITS: readonly { title: string; body: string }[] = [
  {
    title: 'においと汚れ残し 無し',
    body: '徹底洗浄して、一部部品交換します。ニオイ、シミ汚れ残りはありません。',
  },
  {
    title: '代車と入替',
    body: '代車と入替で、ふだんの移動はそのままです。',
  },
  {
    title: '保険会社へ申請します',
    body: '保険会社へ出す見積書・写真・報告書を用意して申請します。',
  },
];

export const TOUYU_FOOTER_NOTE =
  '代車と入れ替えてお車をお預かりし、自社の工場で洗ってからお返しします。';

export const TOUYU_FORM_LEAD =
  'すべての項目が必須です。返信のためメールアドレスを、お引き取りにうかがう地域の確認のため郵便番号を入力してください。';

/** Placeholders for this LP only. Other pages keep the shared samples. */
export const TOUYU_FORM_PLACEHOLDERS = {
  phone: '例：0××-××××-××××',
  postal: '例：×××-××××',
  postalTitle: '郵便番号は7桁で入力してください。例：×××-××××',
} as const;

export type TouyuGroupId =
  | 'tohoku'
  | 'kanto'
  | 'koshinetsu'
  | 'tokai'
  | 'kinki'
  | 'chugoku'
  | 'shikoku'
  | 'kyushu';

export const TOUYU_GROUPS: readonly { id: TouyuGroupId; label: string }[] = [
  { id: 'tohoku', label: '東北' },
  { id: 'kanto', label: '関東' },
  { id: 'koshinetsu', label: '甲信越・北陸' },
  { id: 'tokai', label: '東海' },
  { id: 'kinki', label: '近畿' },
  { id: 'chugoku', label: '中国' },
  { id: 'shikoku', label: '四国' },
  { id: 'kyushu', label: '九州' },
];

export type TouyuPrefecture = {
  id: string;
  name: string;
  group: TouyuGroupId;
  cities: readonly [string, string, string];
  title: string;
  h1: string;
  description: string;
  lead: string;
  pickup: string;
  neighbors: readonly string[];
  faqs: readonly [TouyuFaq, TouyuFaq];
};

const REGION_TOP_IDS = new Set(regions.map((region) => region.id));

export function hasPrefectureTop(id: string): boolean {
  return REGION_TOP_IDS.has(id);
}

/** First-view heading. City names stay off this line so the whole prefecture reads as covered. */
export function touyuFvHeading(prefecture: { id: string; name: string }): string {
  if (prefecture.id === 'kumamoto') return '熊本県・天草で 車両保険を使って、灯油こぼし対応';
  if (prefecture.id === 'hyogo') return '兵庫県・淡路島で 車両保険を使って、灯油こぼし対応';
  return `${prefecture.name}で 車両保険を使って、灯油こぼし対応`;
}

export function touyuHokenPath(id: string): string {
  return `/regions/${id}/${TOUYU_HOKEN_SLUG}/`;
}

export function touyuOnsitePath(id: string): string | null {
  return hasPrefectureTop(id) ? `/regions/${id}/touyu-kobosi/` : null;
}

export function prefectureTopPath(id: string): string | null {
  return hasPrefectureTop(id) ? `/regions/${id}/` : null;
}

function faq(q: string, a: string): TouyuFaq {
  return { q, a };
}

export const TOUYU_PREFECTURES: readonly TouyuPrefecture[] = [
  {
    id: 'aomori',
    name: '青森県',
    group: 'tohoku',
    cities: ['青森市', '八戸市', '弘前市'],
    title: '青森県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '青森県で 車両保険を使って、灯油こぼし対応',
    description:
      '青森県で、車両保険を使って灯油こぼしに対応します。青森県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '青森市から八戸市、弘前市まで、県内の灯油こぼしを一つの窓口で受けています。冬に暖房用の灯油を車へ積む家庭が多い土地です。タンクが荷室で倒れても、洗いは工場で行います。',
    pickup: '青森市、八戸市、弘前市など、青森県全域が対象です。',
    neighbors: ['iwate', 'akita', 'miyagi', 'yamagata'],
    faqs: [
      faq(
        '雪の日にポリタンクが荷室で倒れた車も洗えますか？',
        '灯油が座席、床、荷室のどれかにかかっていれば対象です。雪の日の買い出し途中かどうかでは分けていません。灯油以外の燃料は、このページでは受けていません。',
      ),
    ],
  },
  {
    id: 'iwate',
    name: '岩手県',
    group: 'tohoku',
    cities: ['盛岡市', '一関市', '花巻市'],
    title: '岩手県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '岩手県で 車両保険を使って、灯油こぼし対応',
    description:
      '岩手県で、車両保険を使って灯油こぼしに対応します。岩手県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '県の南北が長い岩手では、盛岡市だけでなく一関市や花巻市からも同じ窓口です。灯油の缶を荷室に置いたまま走ると、傾きで漏れることがあります。染みた床は、現地で洗わず工場へ運びます。',
    pickup: '盛岡市、一関市、花巻市など、岩手県全域が対象です。',
    neighbors: ['aomori', 'akita', 'miyagi', 'yamagata', 'fukushima'],
    faqs: [
      faq(
        '花巻市でシートの上に灯油が落ちた場合、荷室だけが対象ですか？',
        '座席も床も荷室も、灯油がかかっていればこのページの対象です。かかった場所がシートだけでも、荷室だけでも、分けてお断りしてはいません。',
      ),
    ],
  },
  {
    id: 'miyagi',
    name: '宮城県',
    group: 'tohoku',
    cities: ['仙台市', '石巻市', '大崎市'],
    title: '宮城県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '宮城県で 車両保険を使って、灯油こぼし対応',
    description:
      '宮城県で、車両保険を使って灯油こぼしに対応します。宮城県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '仙台市の街中でも、石巻市や大崎市でも、冬場は灯油のポリタンクをトランクに載せる光景があります。漏れたあとに芳香剤で隠しても、染みは床の下に残ります。宮城県内の車は、工場で座席と荷室を洗います。',
    pickup: '仙台市、石巻市、大崎市など、宮城県全域が対象です。',
    neighbors: ['iwate', 'akita', 'yamagata', 'fukushima', 'niigata'],
    faqs: [
      faq(
        '仙台市で荷室のマットの下まで灯油が回った車は対象ですか？',
        'マットの下や床材まで染みていても、中身が灯油なら対象です。どこまで染みたかは、工場でカーペットを外したあとに確認します。',
      ),
    ],
  },
  {
    id: 'akita',
    name: '秋田県',
    group: 'tohoku',
    cities: ['秋田市', '横手市', '大館市'],
    title: '秋田県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '秋田県で 車両保険を使って、灯油こぼし対応',
    description:
      '秋田県で、車両保険を使って灯油こぼしに対応します。秋田県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '秋田市、横手市、大館市は雪の期間が長く、灯油をまとめ買いして車で持ち帰る機会があります。缶のふたが緩んだまま荷室に置くと、床へ染みます。秋田県の車はお預かりして、工場で洗います。',
    pickup: '秋田市、横手市、大館市など、秋田県全域が対象です。',
    neighbors: ['aomori', 'iwate', 'yamagata', 'miyagi'],
    faqs: [
      faq(
        '灯油が床に少ししか落ちていなくても、秋田県から預かれますか？',
        '量の大小では対象を分けていません。においが残る少量でも対象です。費用は状況で変わるので、電話・LINE・フォームでご相談ください。',
      ),
    ],
  },
  {
    id: 'yamagata',
    name: '山形県',
    group: 'tohoku',
    cities: ['山形市', '酒田市', '米沢市'],
    title: '山形県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '山形県で 車両保険を使って、灯油こぼし対応',
    description:
      '山形県で、車両保険を使って灯油こぼしに対応します。山形県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '内陸の山形市・米沢市と、日本海側の酒田市では雪の降り方が違います。どちらも冬に灯油を車で運ぶことがあります。荷室で漏れた灯油は、県内から受け取って工場の工程で洗います。',
    pickup: '山形市、酒田市、米沢市など、山形県全域が対象です。',
    neighbors: ['akita', 'miyagi', 'fukushima', 'niigata', 'iwate'],
    faqs: [
      faq(
        '米沢市で後部座席の下まで灯油が落ちた場合も洗えますか？',
        '後部座席の下も、灯油が届いていれば対象です。荷室だけに限りません。座席、床、荷室のどこにかかっていても対象です。',
      ),
    ],
  },
  {
    id: 'fukushima',
    name: '福島県',
    group: 'tohoku',
    cities: ['福島市', '郡山市', 'いわき市'],
    title: '福島県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '福島県で 車両保険を使って、灯油こぼし対応',
    description:
      '福島県で、車両保険を使って灯油こぼしに対応します。福島県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '福島市、郡山市、いわき市では、冬の寒さは同じではありません。いわき市でも、冬に灯油缶を車へ積むことがあります。県内のどこで漏れても、車をお預かりして工場で洗います。',
    pickup: '福島市、郡山市、いわき市など、福島県全域が対象です。',
    neighbors: ['miyagi', 'yamagata', 'niigata', 'tochigi', 'ibaraki', 'gunma'],
    faqs: [
      faq(
        '福島市で助手席の床だけに灯油が落ちた車は、荷室のメニューですか？',
        '助手席の床も対象です。荷室専用のメニューにはしていません。灯油が座席か床か荷室にあれば、このページの洗浄です。',
      ),
    ],
  },
  {
    id: 'ibaraki',
    name: '茨城県',
    group: 'kanto',
    cities: ['水戸市', 'つくば市', '日立市'],
    title: '茨城県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '茨城県で 車両保険を使って、灯油こぼし対応',
    description:
      '茨城県で、車両保険を使って灯油こぼしに対応します。茨城県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '水戸市、日立市、つくば市では、灯油の使い方は同じではありません。床が湿った車は、茨城県内からお預かりします。',
    pickup: '水戸市、つくば市、日立市など、茨城県全域が対象です。',
    neighbors: ['tochigi', 'chiba', 'saitama', 'fukushima', 'gunma'],
    faqs: [
      faq(
        '日立市で荷室のすき間に灯油が流れた場合も見てもらえますか？',
        'すき間へ流れていても、灯油であれば対象です。表面を拭いたあとににおいが残る場合も対象です。染みの深さは工場でカーペットを外して見ます。',
      ),
    ],
  },
  {
    id: 'tochigi',
    name: '栃木県',
    group: 'kanto',
    cities: ['宇都宮市', '小山市', '那須塩原市'],
    title: '栃木県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '栃木県で 車両保険を使って、灯油こぼし対応',
    description:
      '栃木県で、車両保険を使って灯油こぼしに対応します。栃木県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '宇都宮市と小山市、北の那須塩原市では冬の長さが少し違います。灯油缶を後部に積んで漏れた場合は、どの市でも栃木県の預かりです。座席と荷室を工場で洗ってからお返しします。',
    pickup: '宇都宮市、小山市、那須塩原市など、栃木県全域が対象です。',
    neighbors: ['ibaraki', 'gunma', 'saitama', 'fukushima', 'niigata'],
    faqs: [
      faq(
        '宇都宮市で運転席の床マットだけが灯油くさいときは対象ですか？',
        '運転席の床マットでも、原因が灯油なら対象です。荷室に限ったページではありません。マットの下まで染みていないかは、預かったあとに確認します。',
      ),
    ],
  },
  {
    id: 'gunma',
    name: '群馬県',
    group: 'kanto',
    cities: ['前橋市', '高崎市', '太田市'],
    title: '群馬県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '群馬県で 車両保険を使って、灯油こぼし対応',
    description:
      '群馬県で、車両保険を使って灯油こぼしに対応します。群馬県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '前橋市、高崎市、太田市は冬のからっ風の土地で、暖房用の灯油を車で補充することがあります。荷室の段差で缶が転がると、カーペットの裏まで油が入ります。群馬県の車は工場でその裏まで見ます。',
    pickup: '前橋市、高崎市、太田市など、群馬県全域が対象です。',
    neighbors: ['tochigi', 'saitama', 'nagano', 'niigata', 'fukushima'],
    faqs: [
      faq(
        '高崎市でシートベルトの根元まで灯油が垂れた場合も洗えますか？',
        'シートベルトの根元も、灯油がかかっていれば見てほしい箇所として受けます。外せる内装は工場で外し、届いている範囲を確認してから洗います。',
      ),
    ],
  },
  {
    id: 'saitama',
    name: '埼玉県',
    group: 'kanto',
    cities: ['さいたま市', '川口市', '川越市'],
    title: '埼玉県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '埼玉県で 車両保険を使って、灯油こぼし対応',
    description:
      '埼玉県で、車両保険を使って灯油こぼしに対応します。埼玉県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: 'さいたま市、川口市、川越市は住宅が近く、灯油の缶を短時間だけ荷室に置くことがあります。短い距離でも、ふたが開いていれば床は染みます。埼玉県内の車はお預かりして、工場で洗います。',
    pickup: 'さいたま市、川口市、川越市など、埼玉県全域が対象です。',
    neighbors: ['gunma', 'tochigi', 'ibaraki', 'chiba', 'tokyo', 'nagano'],
    faqs: [
      faq(
        'さいたま市でチャイルドシートの下に灯油が落ちた車は対象ですか？',
        'チャイルドシートの下でも、こぼれたものが灯油なら対象です。洗い方は工場で決めます。',
      ),
    ],
  },
  {
    id: 'chiba',
    name: '千葉県',
    group: 'kanto',
    cities: ['千葉市', '船橋市', '柏市'],
    title: '千葉県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '千葉県で 車両保険を使って、灯油こぼし対応',
    description:
      '千葉県で、車両保険を使って灯油こぼしに対応します。千葉県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '千葉市から船橋市、柏市へ灯油を運ぶ途中で、荷室のくぼみに油が溜まることがあります。湾岸でも内陸でも、県内なら受け取る窓口は同じです。染みたカーペットは工場で外して洗います。',
    pickup: '千葉市、船橋市、柏市など、千葉県全域が対象です。',
    neighbors: ['ibaraki', 'saitama', 'tokyo', 'kanagawa'],
    faqs: [
      faq(
        '柏市でラゲッジの床下収納に灯油が入った場合も見られますか？',
        '床下収納に流れ込んでいても、灯油なら対象です。どこまで外すかは工場で判断します。',
      ),
    ],
  },
  {
    id: 'tokyo',
    name: '東京都',
    group: 'kanto',
    cities: ['新宿区', '八王子市', '町田市'],
    title: '東京都の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '東京都で 車両保険を使って、灯油こぼし対応',
    description:
      '東京都で、車両保険を使って灯油こぼしに対応します。東京都全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '新宿区のような区部でも、八王子市や町田市でも、灯油缶を短時間だけ車に載せることはあります。都内は移動が短いぶん、漏れたことに気づくのが遅れる場合もあります。東京都からの預かりは、工場で座席と荷室を洗います。',
    pickup: '新宿区、八王子市、町田市など、東京都全域が対象です。',
    neighbors: ['saitama', 'chiba', 'kanagawa', 'yamanashi'],
    faqs: [
      faq(
        '新宿区で助手席に灯油の缶を置いたまま染みた場合も対象ですか？',
        '助手席に置いた缶から染みていても、中身が灯油なら対象です。荷室だけでないことを、このページでは最初に伝えています。',
      ),
    ],
  },
  {
    id: 'kanagawa',
    name: '神奈川県',
    group: 'kanto',
    cities: ['横浜市', '川崎市', '相模原市'],
    title: '神奈川県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '神奈川県で 車両保険を使って、灯油こぼし対応',
    description:
      '神奈川県で、車両保険を使って灯油こぼしに対応します。神奈川県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '横浜市、川崎市、相模原市は坂が多く、短い移動でも荷室の缶が倒れることがあります。漏れた灯油は、シートの縫い目に残りやすいです。神奈川県内から受け取って、工場で洗います。',
    pickup: '横浜市、川崎市、相模原市など、神奈川県全域が対象です。',
    neighbors: ['tokyo', 'chiba', 'saitama', 'yamanashi', 'shizuoka'],
    faqs: [
      faq(
        '相模原市でセカンドシートの合わせ目に灯油が入ったときは？',
        '合わせ目に入っていても対象です。奥まで洗えるかは、預かったあとに内装を外して見ます。',
      ),
    ],
  },
  {
    id: 'niigata',
    name: '新潟県',
    group: 'koshinetsu',
    cities: ['新潟市', '長岡市', '上越市'],
    title: '新潟県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '新潟県で 車両保険を使って、灯油こぼし対応',
    description:
      '新潟県で、車両保険を使って灯油こぼしに対応します。新潟県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '新潟市、長岡市、上越市は雪の季節が長く、灯油の買い出しでトランクを使う週があります。湿った雪で缶が滑ると、荷室の端に油が寄ります。新潟県の洗浄は、その荷室を工場で外して行います。',
    pickup: '新潟市、長岡市、上越市など、新潟県全域が対象です。',
    neighbors: ['yamagata', 'fukushima', 'gunma', 'nagano', 'toyama'],
    faqs: [
      faq(
        '新潟市でスタッドレスへ履き替える日に、灯油も一緒にこぼした場合は？',
        '履き替えの日かどうかは条件にしていません。こぼれたものが灯油で、座席か床か荷室が汚れていれば対象です。',
      ),
    ],
  },
  {
    id: 'toyama',
    name: '富山県',
    group: 'koshinetsu',
    cities: ['富山市', '高岡市', '魚津市'],
    title: '富山県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '富山県で 車両保険を使って、灯油こぼし対応',
    description:
      '富山県で、車両保険を使って灯油こぼしに対応します。富山県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '富山市、高岡市、魚津市は冬の降水が多く、灯油缶を荷室に固定しきれないことがあります。水と油が混ざったように見えても、においの元が灯油ならこのページの洗浄です。県内から預かり、工場で乾かして戻します。',
    pickup: '富山市、高岡市、魚津市など、富山県全域が対象です。',
    neighbors: ['niigata', 'nagano', 'gifu', 'ishikawa', 'fukui'],
    faqs: [
      faq(
        '高岡市で荷室の板の継ぎ目に灯油が染みた車は洗えますか？',
        '継ぎ目に染みていても対象です。板を外せるかは車によって違います。外す範囲は、預かった工場で見てから決めます。',
      ),
    ],
  },
  {
    id: 'ishikawa',
    name: '石川県',
    group: 'koshinetsu',
    cities: ['金沢市', '白山市', '小松市'],
    title: '石川県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '石川県で 車両保険を使って、灯油こぼし対応',
    description:
      '石川県で、車両保険を使って灯油こぼしに対応します。石川県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '金沢市、白山市、小松市は、冬に灯油をまとめて運ぶ家庭があります。加賀と能登を一つの県として、漏れた車は同じ窓口で受けます。においに気づいてからでも、座席と荷室は工場で洗えます。',
    pickup: '金沢市、白山市、小松市など、石川県全域が対象です。',
    neighbors: ['toyama', 'fukui', 'gifu', 'nagano'],
    faqs: [
      faq(
        '小松市で後部の折りたたみシートに灯油がかかった場合は？',
        '折りたたみシートも座席です。灯油がかかっていれば対象に入ります。荷室の床とつながって染みていても対象です。',
      ),
    ],
  },
  {
    id: 'fukui',
    name: '福井県',
    group: 'koshinetsu',
    cities: ['福井市', '敦賀市', '鯖江市'],
    title: '福井県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '福井県で 車両保険を使って、灯油こぼし対応',
    description:
      '福井県で、車両保険を使って灯油こぼしに対応します。福井県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '福井市、敦賀市、鯖江市は雪の日に灯油を補充する週があります。嶺北と嶺南を別のサービスには分けず、県内の漏れは同じ工程です。カーペットを外す作業は、現地ではなく工場で行います。',
    pickup: '福井市、敦賀市、鯖江市など、福井県全域が対象です。',
    neighbors: ['ishikawa', 'gifu', 'shiga', 'kyoto', 'toyama'],
    faqs: [
      faq(
        '鯖江市で運転のあとにはじめて灯油臭に気づいた車も対象ですか？',
        '気づいたタイミングがあとからでも、灯油が座席か床か荷室に残っていれば対象です。走りながら落ちた場合と、駐車中に落ちた場合を、このページでは分けていません。',
      ),
    ],
  },
  {
    id: 'yamanashi',
    name: '山梨県',
    group: 'koshinetsu',
    cities: ['甲府市', '富士吉田市', '甲斐市'],
    title: '山梨県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '山梨県で 車両保険を使って、灯油こぼし対応',
    description:
      '山梨県で、車両保険を使って灯油こぼしに対応します。山梨県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '甲府市の盆地と、富士吉田市のほうでは冬の冷え方が違います。どちらの家でも、灯油を車で持ち帰ることはあります。甲斐市を含めて山梨県内の染みは、工場で座席と荷室を洗います。',
    pickup: '甲府市、富士吉田市、甲斐市など、山梨県全域が対象です。',
    neighbors: ['tokyo', 'kanagawa', 'shizuoka', 'nagano', 'saitama'],
    faqs: [
      faq(
        '甲府市でスキーへ行く荷物と一緒に灯油がこぼれた場合は？',
        '同行の荷物の種類では判断しません。灯油が車の座席、床、荷室にかかっていれば対象です。',
      ),
    ],
  },
  {
    id: 'nagano',
    name: '長野県',
    group: 'koshinetsu',
    cities: ['長野市', '松本市', '上田市'],
    title: '長野県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '長野県で 車両保険を使って、灯油こぼし対応',
    description:
      '長野県で、車両保険を使って灯油こぼしに対応します。長野県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '長野市、松本市、上田市は標高も冬の長さも同じではありません。それでも暖房用の灯油を荷室で運ぶ機会は県内にあります。漏れたあとの洗いは、その場所の広さに頼らず、車を預かって行います。',
    pickup: '長野市、松本市、上田市など、長野県全域が対象です。',
    neighbors: ['niigata', 'gunma', 'yamanashi', 'gifu', 'aichi', 'toyama'],
    faqs: [
      faq(
        '上田市で荷室のスペアタイヤ入れに灯油が落ちたときは？',
        'スペアタイヤの収納に落ちていても、灯油なら対象です。洗いは工場で行います。',
      ),
    ],
  },
  {
    id: 'gifu',
    name: '岐阜県',
    group: 'tokai',
    cities: ['岐阜市', '大垣市', '高山市'],
    title: '岐阜県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '岐阜県で 車両保険を使って、灯油こぼし対応',
    description:
      '岐阜県で、車両保険を使って灯油こぼしに対応します。岐阜県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '岐阜市、大垣市、高山市では、冬の灯油の使い方は同じではありません。どこで漏れても、工場で座席と床を洗います。',
    pickup: '岐阜市、大垣市、高山市など、岐阜県全域が対象です。',
    neighbors: ['nagano', 'toyama', 'ishikawa', 'fukui', 'aichi', 'mie'],
    faqs: [
      faq(
        '大垣市で軽自動車の荷室いっぱいまで灯油が広がった場合は？',
        '軽自動車の荷室でも対象です。広がった広さでページを分けてはいません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。',
      ),
    ],
  },
  {
    id: 'shizuoka',
    name: '静岡県',
    group: 'tokai',
    cities: ['静岡市', '浜松市', '富士市'],
    title: '静岡県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '静岡県で 車両保険を使って、灯油こぼし対応',
    description:
      '静岡県で、車両保険を使って灯油こぼしに対応します。静岡県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '静岡市、浜松市、富士市は冬が短い地域でも、作業や引っ越しで灯油缶を荷室に載せることがあります。暖房の季節だけを対象にはしていません。静岡県内で灯油がかかった車は、工場で洗います。',
    pickup: '静岡市、浜松市、富士市など、静岡県全域が対象です。',
    neighbors: ['kanagawa', 'yamanashi', 'nagano', 'aichi'],
    faqs: [
      faq(
        '富士市で冬以外に灯油がこぼれた車も、このページでよいですか？',
        '季節では限定していません。冬でなくても、灯油が座席・床・荷室にあれば対象です。',
      ),
    ],
  },
  {
    id: 'aichi',
    name: '愛知県',
    group: 'tokai',
    cities: ['名古屋市', '豊田市', '岡崎市'],
    title: '愛知県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '愛知県で 車両保険を使って、灯油こぼし対応',
    description:
      '愛知県で、車両保険を使って灯油こぼしに対応します。愛知県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '名古屋市、豊田市、岡崎市は移動が多く、灯油の缶を短時間だけ後部に置くことがあります。信号待ちの傾きでも、ふたが緩いと床が湿ります。愛知県の車は県内から受け取り、工場で内装を外して洗います。',
    pickup: '名古屋市、豊田市、岡崎市など、愛知県全域が対象です。',
    neighbors: ['gifu', 'shizuoka', 'mie', 'nagano'],
    faqs: [
      faq(
        '岡崎市でミニバンの3列目の下まで灯油が回った場合は？',
        '3列目の下も座席と床の範囲です。灯油が届いていれば対象です。',
      ),
    ],
  },
  {
    id: 'mie',
    name: '三重県',
    group: 'tokai',
    cities: ['津市', '四日市市', '伊勢市'],
    title: '三重県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '三重県で 車両保険を使って、灯油こぼし対応',
    description:
      '三重県で、車両保険を使って灯油こぼしに対応します。三重県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '津市、四日市市、伊勢市は海側の道が多く、荷室の荷物がカーブで寄ることがあります。灯油缶がその荷室にあると、漏れは床の端に集まります。三重県内の車は、集まった染みごとお預かりします。',
    pickup: '津市、四日市市、伊勢市など、三重県全域が対象です。',
    neighbors: ['aichi', 'gifu', 'shiga', 'kyoto', 'nara', 'wakayama'],
    faqs: [
      faq(
        '伊勢市で漁や仕事の道具と一緒に灯油がこぼれた車は対象ですか？',
        '一緒に積んでいた道具の種類では判断しません。車の座席、床、荷室に灯油がかかっていれば対象です。',
      ),
    ],
  },
  {
    id: 'shiga',
    name: '滋賀県',
    group: 'kinki',
    cities: ['大津市', '草津市', '彦根市'],
    title: '滋賀県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '滋賀県で 車両保険を使って、灯油こぼし対応',
    description:
      '滋賀県で、車両保険を使って灯油こぼしに対応します。滋賀県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '大津市、草津市、彦根市は湖の周りで冬の湿り気が違います。灯油が床に落ちたあとに窓を閉めたままだと、においがシートに戻ることがあります。滋賀県の洗浄は、窓を開けて待つ方法ではなく、車を預かって行います。',
    pickup: '大津市、草津市、彦根市など、滋賀県全域が対象です。',
    neighbors: ['fukui', 'gifu', 'mie', 'kyoto'],
    faqs: [
      faq(
        '彦根市で助手席と荷室の両方に灯油が飛んだ場合は？',
        '両方とも対象です。座席だけのメニュー、荷室だけのメニューには分けていません。',
      ),
    ],
  },
  {
    id: 'kyoto',
    name: '京都府',
    group: 'kinki',
    cities: ['京都市', '宇治市', '福知山市'],
    title: '京都府の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '京都府で 車両保険を使って、灯油こぼし対応',
    description:
      '京都府で、車両保険を使って灯油こぼしに対応します。京都府全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '京都市と宇治市、北部の福知山市では冬の灯油の買い方が同じではありません。府の中で漏れた車は、一つの預かりとして受けます。狭い道かどうかは伺わず、車を受け取って工場で洗います。',
    pickup: '京都市、宇治市、福知山市など、京都府全域が対象です。',
    neighbors: ['fukui', 'shiga', 'mie', 'nara', 'osaka', 'hyogo'],
    faqs: [
      faq(
        '京都市で町家の前に停めた車の荷室に灯油がこぼれた場合は？',
        '停めていた場所の種類では対象を決めていません。荷室に灯油がかかった車であれば、このページの洗浄です。',
      ),
    ],
  },
  {
    id: 'osaka',
    name: '大阪府',
    group: 'kinki',
    cities: ['大阪市', '堺市', '東大阪市'],
    title: '大阪府の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '大阪府で 車両保険を使って、灯油こぼし対応',
    description:
      '大阪府で、車両保険を使って灯油こぼしに対応します。大阪府全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '大阪市、堺市、東大阪市でも、灯油缶を荷室に立てかけることがあります。段差や急ブレーキで倒れると、床のフェルトまで染みることがあります。大阪府では、そのフェルトを工場で外して洗います。',
    pickup: '大阪市、堺市、東大阪市など、大阪府全域が対象です。',
    neighbors: ['kyoto', 'hyogo', 'nara', 'wakayama', 'shiga'],
    faqs: [
      faq(
        '東大阪市で軽ワゴンの荷室に灯油が広がった場合、座席は見なくてもよいですか？',
        '荷室が主な染みでも、においが座席に移っていれば座席も洗います。どこまでかは工場で確認します。灯油であることが対象の条件です。',
      ),
    ],
  },
  {
    id: 'hyogo',
    name: '兵庫県',
    group: 'kinki',
    cities: ['神戸市', '姫路市', '尼崎市'],
    title: '兵庫県・淡路島の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '兵庫県・淡路島で 車両保険を使って、灯油こぼし対応',
    description:
      '兵庫県・淡路島で、車両保険を使って灯油こぼしに対応します。兵庫県全域と、橋で車が渡れる淡路島が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '神戸市、尼崎市、姫路市は県の東西で気候が少し違います。灯油を車で運ぶ機会は、都市部でも残っています。兵庫県内で床が湿った車は、現地の作業条件を伺わずにお預かりします。',
    pickup: '神戸市、姫路市、尼崎市など、兵庫県全域が対象です。',
    neighbors: ['kyoto', 'osaka', 'okayama', 'tottori', 'nara'],
    faqs: [
      faq(
        '尼崎市でフロントシートのレール付近まで灯油が流れたときは？',
        'レール付近も床の一部として見ます。灯油が流れていれば対象です。金属のレールを外す必要があるかは、工場で確認します。',
      ),
    ],
  },
  {
    id: 'nara',
    name: '奈良県',
    group: 'kinki',
    cities: ['奈良市', '橿原市', '生駒市'],
    title: '奈良県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '奈良県で 車両保険を使って、灯油こぼし対応',
    description:
      '奈良県で、車両保険を使って灯油こぼしに対応します。奈良県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '奈良市、橿原市、生駒市は坂道が多く、荷室の缶が後方へ寄ることがあります。寄った先でふたが開くと、背もたれの裏が湿ります。奈良県の車は、裏まで含めて工場で洗ってからお返しします。',
    pickup: '奈良市、橿原市、生駒市など、奈良県全域が対象です。',
    neighbors: ['kyoto', 'osaka', 'mie', 'wakayama', 'shiga'],
    faqs: [
      faq(
        '生駒市で後ろ向きシートの裏に灯油が飛び散った場合は？',
        'シートの裏も対象です。表側だけがきれいでも、裏に灯油が残っていれば洗います。',
      ),
    ],
  },
  {
    id: 'wakayama',
    name: '和歌山県',
    group: 'kinki',
    cities: ['和歌山市', '田辺市', '橋本市'],
    title: '和歌山県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '和歌山県で 車両保険を使って、灯油こぼし対応',
    description:
      '和歌山県で、車両保険を使って灯油こぼしに対応します。和歌山県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '和歌山市、橋本市、田辺市は県の南北で距離があります。暖房が短い土地でも、灯油缶を仕事や移動で荷室に載せることがあります。和歌山県では季節を条件にせず、灯油がかかった車をお預かりします。',
    pickup: '和歌山市、田辺市、橋本市など、和歌山県全域が対象です。',
    neighbors: ['osaka', 'nara', 'mie', 'kyoto', 'hyogo'],
    faqs: [
      faq(
        '橋本市で冬ではなく、作業用の灯油が荷室に漏れた場合は？',
        '家庭の暖房か作業用かでは分けていません。液体が灯油で、車の座席・床・荷室が汚れていれば対象です。',
      ),
    ],
  },
  {
    id: 'tottori',
    name: '鳥取県',
    group: 'chugoku',
    cities: ['鳥取市', '米子市', '倉吉市'],
    title: '鳥取県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '鳥取県で 車両保険を使って、灯油こぼし対応',
    description:
      '鳥取県で、車両保険を使って灯油こぼしに対応します。鳥取県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '鳥取市、倉吉市、米子市は冬に灯油を車で運ぶ機会があります。県の東と西で雪の量は違っても、漏れたあとの洗い方はこのページで共通です。鳥取県の車は工場でカーペットを外します。',
    pickup: '鳥取市、米子市、倉吉市など、鳥取県全域が対象です。',
    neighbors: ['hyogo', 'okayama', 'shimane', 'hiroshima'],
    faqs: [
      faq(
        '倉吉市で助手席の足元だけ灯油くさい車は、荷室が乾いていれば対象外ですか？',
        '荷室が乾いていても、足元のにおいの原因が灯油なら対象です。荷室と座席の両方が汚れている必要はありません。',
      ),
    ],
  },
  {
    id: 'shimane',
    name: '島根県',
    group: 'chugoku',
    cities: ['松江市', '出雲市', '浜田市'],
    title: '島根県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '島根県で 車両保険を使って、灯油こぼし対応',
    description:
      '島根県で、車両保険を使って灯油こぼしに対応します。島根県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '松江市、出雲市、浜田市では、冬に灯油をまとめて車へ積むことがあります。缶が荷室で横になると、床のフェルトまで染みます。島根県では、そのフェルトを工場で洗います。',
    pickup: '松江市、出雲市、浜田市など、島根県全域が対象です。',
    neighbors: ['tottori', 'hiroshima', 'yamaguchi', 'okayama'],
    faqs: [
      faq(
        '浜田市で荷室の排水口まわりに灯油が集まった場合は？',
        '排水口のまわりも荷室の一部です。灯油が集まっていれば対象です。ゴムや穴の奥は、工場で床を外して確認します。',
      ),
    ],
  },
  {
    id: 'okayama',
    name: '岡山県',
    group: 'chugoku',
    cities: ['岡山市', '倉敷市', '津山市'],
    title: '岡山県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '岡山県で 車両保険を使って、灯油こぼし対応',
    description:
      '岡山県で、車両保険を使って灯油こぼしに対応します。岡山県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '岡山市、倉敷市と、北の津山市では、冬に使う灯油の量は同じではありません。県内で缶が倒れた車は、南からも北からもお預かりし、工場で座席と荷室を洗います。',
    pickup: '岡山市、倉敷市、津山市など、岡山県全域が対象です。',
    neighbors: ['hyogo', 'tottori', 'hiroshima', 'kagawa', 'shimane'],
    faqs: [
      faq(
        '津山市で寒さの厳しい日に灯油がこぼれた車と、岡山市の車で工程は違いますか？',
        '工程は同じ6段階です。寒さで分けてはいません。違うのは、染みの深さを見たあとの洗い方の強さで、それは工場で決めます。',
      ),
    ],
  },
  {
    id: 'hiroshima',
    name: '広島県',
    group: 'chugoku',
    cities: ['広島市', '福山市', '呉市'],
    title: '広島県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '広島県で 車両保険を使って、灯油こぼし対応',
    description:
      '広島県で、車両保険を使って灯油こぼしに対応します。広島県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '広島市、福山市、呉市のどれでも、坂を下るうちに荷室の灯油が床の前方へ流れることがあります。広島県では、その染みごと車をお預かりして工場で洗います。',
    pickup: '広島市、福山市、呉市など、広島県全域が対象です。',
    neighbors: ['okayama', 'shimane', 'yamaguchi', 'tottori', 'ehime'],
    faqs: [
      faq(
        '呉市で荷室のサイドポケットに灯油が残っている場合は？',
        'サイドポケットに残っていても対象です。ポケットを外せるかは車によります。外した方がよいかは、工場で見てから伝えます。',
      ),
    ],
  },
  {
    id: 'yamaguchi',
    name: '山口県',
    group: 'chugoku',
    cities: ['山口市', '下関市', '宇部市'],
    title: '山口県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '山口県で 車両保険を使って、灯油こぼし対応',
    description:
      '山口県で、車両保険を使って灯油こぼしに対応します。山口県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '山口市、下関市、宇部市を含め、山口県全体からお預かりします。冬の期間が短くても、荷室で灯油が漏れることはあります。座席と荷室を工場で洗います。',
    pickup: '山口市、下関市、宇部市など、山口県全域が対象です。',
    neighbors: ['shimane', 'hiroshima', 'fukuoka', 'ehime'],
    faqs: [
      faq(
        'シートの表面が乾いていても、灯油のにおいが残っていれば対象ですか？',
        'はい。においの元が灯油なら対象です。乾いたあとに床の下へ移っていることがあるため、カーペットは工場で外して見ます。',
      ),
    ],
  },
  {
    id: 'tokushima',
    name: '徳島県',
    group: 'shikoku',
    cities: ['徳島市', '鳴門市', '阿南市'],
    title: '徳島県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '徳島県で 車両保険を使って、灯油こぼし対応',
    description:
      '徳島県で、車両保険を使って灯油こぼしに対応します。徳島県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '徳島市、鳴門市、阿南市でも、農業や作業、冬の補助暖房で灯油を車に積むことがあります。徳島県内で染みた車は、工場で洗います。',
    pickup: '徳島市、鳴門市、阿南市など、徳島県全域が対象です。',
    neighbors: ['kagawa', 'ehime', 'kochi', 'hyogo', 'okayama'],
    faqs: [
      faq(
        '阿南市で冬の暖房ではなく、作業の灯油がこぼれた車は対象ですか？',
        '用途が暖房か作業かでは分けません。灯油が車の座席、床、荷室にかかっていれば、このページの対象です。',
      ),
    ],
  },
  {
    id: 'kagawa',
    name: '香川県',
    group: 'shikoku',
    cities: ['高松市', '丸亀市', '坂出市'],
    title: '香川県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '香川県で 車両保険を使って、灯油こぼし対応',
    description:
      '香川県で、車両保険を使って灯油こぼしに対応します。香川県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '高松市、丸亀市、坂出市は県内の移動が短くても、缶が倒れれば床は染みます。香川県内からお預かりし、工場で洗います。',
    pickup: '高松市、丸亀市、坂出市など、香川県全域が対象です。',
    neighbors: ['tokushima', 'ehime', 'okayama', 'kochi'],
    faqs: [
      faq(
        '坂出市で荷室が小さく、灯油がすぐ座席側へ流れた場合は？',
        '荷室から座席へ流れていても対象です。流れた先がシートなら、シートも洗います。',
      ),
    ],
  },
  {
    id: 'ehime',
    name: '愛媛県',
    group: 'shikoku',
    cities: ['松山市', '今治市', '新居浜市'],
    title: '愛媛県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '愛媛県で 車両保険を使って、灯油こぼし対応',
    description:
      '愛媛県で、車両保険を使って灯油こぼしに対応します。愛媛県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '松山市、今治市、新居浜市は瀬戸内で冬が比較的短い土地です。それでも灯油缶を荷室に載せて漏れることはあります。暖かさで対象から外してはいません。愛媛県の車は工場で洗ってお返しします。',
    pickup: '松山市、今治市、新居浜市など、愛媛県全域が対象です。',
    neighbors: ['kagawa', 'tokushima', 'kochi', 'hiroshima', 'oita'],
    faqs: [
      faq(
        '新居浜市で工場勤めの荷物と灯油が同じ荷室で漏れた場合は？',
        '他の荷物と一緒でも、灯油が車内にかかっていれば対象です。道具そのものの清掃は、このページの範囲ではありません。',
      ),
    ],
  },
  {
    id: 'kochi',
    name: '高知県',
    group: 'shikoku',
    cities: ['高知市', '南国市', '四万十市'],
    title: '高知県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '高知県で 車両保険を使って、灯油こぼし対応',
    description:
      '高知県で、車両保険を使って灯油こぼしに対応します。高知県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '高知市、南国市、四万十市は温暖な日が多く、灯油は毎日の暖房というより、必要なときだけ車に積むことがあります。その「必要なとき」に漏れても、高知県の対象です。洗いは工場で行います。',
    pickup: '高知市、南国市、四万十市など、高知県全域が対象です。',
    neighbors: ['ehime', 'tokushima', 'kagawa', 'oita'],
    faqs: [
      faq(
        '四万十市で年に数回しか灯油を積まない車でも頼めますか？',
        '積む回数では判断しません。一度でも灯油が座席、床、荷室にかかっていれば、このページの対象です。',
      ),
    ],
  },
  {
    id: 'fukuoka',
    name: '福岡県',
    group: 'kyushu',
    cities: ['福岡市', '北九州市', '久留米市'],
    title: '福岡県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '福岡県で 車両保険を使って、灯油こぼし対応',
    description:
      '福岡県で、車両保険を使って灯油こぼしに対応します。福岡県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '福岡市、北九州市、久留米市は冬が短くても、灯油を荷室で運ぶ車は残っています。都市部の短い移動で漏れに気づかないこともあります。福岡県の車は、気づいた時点でお預かりし、工場で座席と荷室を洗います。',
    pickup: '福岡市、北九州市、久留米市など、福岡県全域が対象です。',
    neighbors: ['saga', 'oita', 'kumamoto', 'yamaguchi', 'nagasaki'],
    faqs: [
      faq(
        '久留米市でワンボックスの荷室いっぱいに灯油が染みた場合は？',
        'ワンボックスの広い荷室でも対象です。広さでお断りしてはいません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。',
      ),
    ],
  },
  {
    id: 'saga',
    name: '佐賀県',
    group: 'kyushu',
    cities: ['佐賀市', '唐津市', '鳥栖市'],
    title: '佐賀県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '佐賀県で 車両保険を使って、灯油こぼし対応',
    description:
      '佐賀県で、車両保険を使って灯油こぼしに対応します。佐賀県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '佐賀市、唐津市、鳥栖市のどこで灯油がこぼれても、佐賀県内からお預かりして工場で洗います。',
    pickup: '佐賀市、唐津市、鳥栖市など、佐賀県全域が対象です。',
    neighbors: ['fukuoka', 'nagasaki', 'kumamoto', 'oita'],
    faqs: [
      faq(
        '鳥栖市で荷室の段ボールの下だけ灯油で湿っていた場合は？',
        '段ボールの下だけでも、車の床に灯油が届いていれば対象です。',
      ),
    ],
  },
  {
    id: 'nagasaki',
    name: '長崎県',
    group: 'kyushu',
    cities: ['長崎市', '佐世保市', '諫早市'],
    title: '長崎県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '長崎県で 車両保険を使って、灯油こぼし対応',
    description:
      '長崎県で、車両保険を使って灯油こぼしに対応します。長崎県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '長崎市、佐世保市、諫早市は坂が多く、荷室の缶が後方へ動きやすい土地です。灯油がその動きで漏れても、県内なら同じ窓口です。長崎県の洗浄は、坂の上で作業するのではなく、車を預かって行います。',
    pickup: '長崎市、佐世保市、諫早市など、長崎県全域が対象です。',
    neighbors: ['saga', 'fukuoka', 'kumamoto', 'kagoshima'],
    faqs: [
      faq(
        '諫早市で坂道を下ったあとに荷室の灯油が前の席へ流れた場合は？',
        '流れた先の席も対象です。坂で動いたこと自体は条件にしていません。灯油が座席と荷室のどちらに残っていても対象です。',
      ),
    ],
  },
  {
    id: 'kumamoto',
    name: '熊本県',
    group: 'kyushu',
    cities: ['熊本市', '八代市', '合志市'],
    title: '熊本県・天草の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '熊本県・天草で 車両保険を使って、灯油こぼし対応',
    description:
      '熊本県・天草で、車両保険を使って灯油こぼしに対応します。熊本県全域と、橋で車が渡れる天草が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '熊本市、八代市、合志市からお預かりします。橋で車が渡れる天草も、同じ範囲です。工場で座席と荷室を洗います。',
    pickup: '熊本市、八代市、合志市など、熊本県全域が対象です。',
    neighbors: ['fukuoka', 'oita', 'miyazaki', 'kagoshima', 'saga', 'nagasaki'],
    faqs: [
      faq(
        '合志市で床は乾いた色なのに、翌日も灯油のにおいがする車は？',
        '色が薄くても、においの原因が灯油なら対象です。乾いたように見えて、下のフェルトが湿っていることがあります。確認は工場で床を外して行います。',
      ),
    ],
  },
  {
    id: 'oita',
    name: '大分県',
    group: 'kyushu',
    cities: ['大分市', '別府市', '中津市'],
    title: '大分県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '大分県で 車両保険を使って、灯油こぼし対応',
    description:
      '大分県で、車両保険を使って灯油こぼしに対応します。大分県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '大分市、別府市、中津市は県の北と南で移動があります。灯油缶をその移動の荷室に置くと、カーブで倒れることがあります。大分県の車は、倒れたあとの染みを工場の工程で洗います。',
    pickup: '大分市、別府市、中津市など、大分県全域が対象です。',
    neighbors: ['fukuoka', 'kumamoto', 'miyazaki', 'ehime', 'saga'],
    faqs: [
      faq(
        '別府市で旅行の荷物の下に灯油が染みて帰ってきた車は対象ですか？',
        '旅行中かどうかは条件にしていません。帰ったあとの車でも、座席・床・荷室に灯油が残っていれば対象です。',
      ),
    ],
  },
  {
    id: 'miyazaki',
    name: '宮崎県',
    group: 'kyushu',
    cities: ['宮崎市', '都城市', '延岡市'],
    title: '宮崎県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '宮崎県で 車両保険を使って、灯油こぼし対応',
    description:
      '宮崎県で、車両保険を使って灯油こぼしに対応します。宮崎県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '宮崎市、都城市、延岡市は暖かい日が長く、灯油は暖房の毎日使いではないことが多い土地です。それでも缶を運んで荷室が湿ることはあります。宮崎県では暖かさを理由に対象外にはせず、灯油の染みをお預かりします。',
    pickup: '宮崎市、都城市、延岡市など、宮崎県全域が対象です。',
    neighbors: ['oita', 'kumamoto', 'kagoshima', 'fukuoka'],
    faqs: [
      faq(
        '延岡市で夏に近い時期へ灯油がこぼれた車も洗えますか？',
        '時期では限定していません。暖かい季節でも、灯油が座席、床、荷室にあればこのページの対象です。',
      ),
    ],
  },
  {
    id: 'kagoshima',
    name: '鹿児島県',
    group: 'kyushu',
    cities: ['鹿児島市', '霧島市', '鹿屋市'],
    title: '鹿児島県の灯油こぼし対応｜車両保険を使って工場で洗浄｜車内清掃「特急便」',
    h1: '鹿児島県で 車両保険を使って、灯油こぼし対応',
    description:
      '鹿児島県で、車両保険を使って灯油こぼしに対応します。鹿児島県全域が対象です。金額は載せていません。費用は状況で変わるので、電話・LINE・フォームでご相談ください。代車と入れ替えてお車をお預かりします。',
    lead: '鹿児島市、霧島市、鹿屋市は南国でも、必要なときに灯油を車へ積むことがあります。火山灰の季節と灯油の漏れは別の話です。鹿児島県のこのページは、灯油が座席か荷室にかかった車だけを工場で洗います。',
    pickup: '鹿児島市、霧島市、鹿屋市など、鹿児島県全域が対象です。',
    neighbors: ['kumamoto', 'miyazaki', 'oita', 'nagasaki'],
    faqs: [
      faq(
        '鹿屋市で荷室の灯油と、シートに付いた別の汚れが両方ある場合は？',
        'このページで洗うのは灯油がかかった座席、床、荷室です。灯油と関係のない汚れだけを目的にした清掃は、通常の車内清掃のページへご相談ください。',
      ),
    ],
  },
];

const BY_ID = new Map(TOUYU_PREFECTURES.map((prefecture) => [prefecture.id, prefecture]));

export function getTouyuPrefecture(id: string): TouyuPrefecture | undefined {
  return BY_ID.get(id);
}

export function touyuPrefecturesInGroup(group: TouyuGroupId): readonly TouyuPrefecture[] {
  return TOUYU_PREFECTURES.filter((prefecture) => prefecture.group === group);
}

export function touyuNeighbors(prefecture: TouyuPrefecture): TouyuPrefecture[] {
  return prefecture.neighbors.map((id) => {
    const neighbor = BY_ID.get(id);
    if (!neighbor) throw new Error(`Unknown touyu neighbor ${id} on ${prefecture.id}`);
    return neighbor;
  });
}

export function touyuFaqsFor(prefecture: TouyuPrefecture): TouyuFaq[] {
  const island = touyuIslandNote(prefecture.id);
  return [...TOUYU_SHARED_FAQS, ...prefecture.faqs, ...(island ? [island.faq] : [])];
}

/** Hub FAQ. Same strings as the visible list on /touyu-hoken/. */
export function touyuHubFaqs(): TouyuFaq[] {
  return [...TOUYU_SHARED_FAQS];
}

/**
 * Islands a car can reach by bridge are inside the pickup area.
 * Islands that require a boat are not. Names are only islands where the
 * road connection is certain. Ferry islands are described without names.
 */
export type TouyuIslandNote = {
  /** Shown with the pickup sentence. Same text as the FAQ answer. */
  line: string;
  /** Bridge-linked islands named on this page. Empty when none are named. */
  namedIslands: readonly string[];
  faq: TouyuFaq;
};

function islandNote(
  id: string,
  name: string,
  namedIslands: readonly string[],
  variant: 0 | 1 | 2,
): [string, TouyuIslandNote] {
  const named = namedIslands.length > 0 ? `（${namedIslands.join('、')}）` : '';
  const line =
    variant === 0
      ? `${name}では、橋で車が通れる島${named}もお引き取りできます。船でしか行けない島は対応エリア外です。`
      : variant === 1
        ? `船でしか行けない島は、${name}の対応エリア外です。橋で車が通れる島${named}はお引き取りできます。`
        : `${name}の引き取りには、橋で車が通れる島${named}を含みます。船が必要な島は対応エリア外です。`;
  return [
    id,
    {
      line,
      namedIslands,
      faq: {
        q: `${name}の島からも、車を預かれますか？`,
        a: line,
      },
    },
  ];
}

export const TOUYU_ISLAND_NOTES: Readonly<Record<string, TouyuIslandNote>> = Object.fromEntries([
  islandNote('hyogo', '兵庫県', ['淡路島'], 0),
  islandNote('kumamoto', '熊本県', ['天草'], 1),
  islandNote('yamaguchi', '山口県', ['周防大島', '角島'], 2),
  islandNote('hiroshima', '広島県', ['倉橋島', '江田島', '向島', '因島', '生口島'], 0),
  islandNote('ehime', '愛媛県', ['大島', '伯方島', '大三島'], 1),
  islandNote('nagasaki', '長崎県', ['平戸島', '生月島'], 2),
  islandNote('fukuoka', '福岡県', ['志賀島'], 0),
  islandNote('kagoshima', '鹿児島県', ['長島'], 1),
  islandNote('shimane', '島根県', ['江島'], 2),
  islandNote('tokushima', '徳島県', ['大毛島'], 0),
  islandNote('tokyo', '東京都', [], 1),
  islandNote('niigata', '新潟県', [], 2),
  islandNote('miyagi', '宮城県', [], 0),
  islandNote('yamagata', '山形県', [], 1),
  islandNote('aichi', '愛知県', [], 2),
  islandNote('mie', '三重県', [], 0),
  islandNote('wakayama', '和歌山県', [], 1),
  islandNote('okayama', '岡山県', [], 2),
  islandNote('kagawa', '香川県', [], 0),
  islandNote('shizuoka', '静岡県', [], 1),
  islandNote('oita', '大分県', [], 2),
  islandNote('saga', '佐賀県', [], 0),
  islandNote('ishikawa', '石川県', [], 1),
]);

export function touyuIslandNote(id: string): TouyuIslandNote | undefined {
  return TOUYU_ISLAND_NOTES[id];
}

/** Work photos that read as kerosene cleaning on a phone. The circled-stain shot and the hand in peel.webp are not used. */
export const TOUYU_WORK_PHOTOS = [
  {
    id: 'bare',
    src: '/lp/touyu-hoken/bare.webp',
    alt: 'カーペットを外したあとの床の鉄板',
    caption: 'カーペットを外したあとの床',
  },
  {
    id: 'cargo',
    src: '/lp/touyu-hoken/cargo.webp',
    alt: '荷室のカーペットを外し、下の床材が見えている状態',
    caption: '荷室のカーペットを外したところ',
  },
  {
    id: 'puddle',
    src: '/lp/touyu-hoken/puddle.webp',
    alt: 'こぼれた灯油と、吸い取るために置いた白い吸収材',
    caption: 'こぼれた灯油と吸収材',
  },
  {
    id: 'foam',
    src: '/lp/touyu-hoken/foam.webp',
    alt: '床を外し、下地に白い素材を置いて洗っているところ',
    caption: '下地を洗っているところ',
  },
  {
    id: 'mat',
    src: '/lp/touyu-hoken/mat.webp',
    alt: '外したフロアマット。表面に灯油の跡が残っている',
    caption: '灯油の跡が残ったフロアマット',
  },
  {
    id: 'done',
    src: '/lp/touyu-hoken/done.webp',
    alt: 'シートを外したあとの運転席まわり。組付けの前',
    caption: 'シートを外した運転席（組付け前）',
  },
] as const;

/** Full class strings so the style build keeps each crop. */
export const TOUYU_FV_CROPS = [
  { id: 'center', className: 'object-cover object-[center_40%]' },
  { id: 'high', className: 'object-cover object-[center_12%]' },
  { id: 'low', className: 'object-cover object-[center_88%]' },
  { id: 'left', className: 'object-cover object-[18%_center]' },
  { id: 'right', className: 'object-cover object-[82%_center]' },
] as const;

export type TouyuFv = {
  photoId: (typeof TOUYU_WORK_PHOTOS)[number]['id'];
  cropId: (typeof TOUYU_FV_CROPS)[number]['id'];
  src: string;
  alt: string;
  caption: string;
  className: string;
};

function undirectedNeighbors(): Map<string, Set<string>> {
  const edges = new Map<string, Set<string>>();
  for (const prefecture of TOUYU_PREFECTURES) edges.set(prefecture.id, new Set());
  for (const prefecture of TOUYU_PREFECTURES) {
    for (const id of prefecture.neighbors) {
      edges.get(prefecture.id)?.add(id);
      edges.get(id)?.add(prefecture.id);
    }
  }
  return edges;
}

function assignFirstViews(): Map<string, TouyuFv> {
  const edges = undirectedNeighbors();
  const assigned = new Map<string, TouyuFv>();
  for (const prefecture of TOUYU_PREFECTURES) {
    const neighborPhotos = new Set<string>();
    const neighborKeys = new Set<string>();
    for (const id of edges.get(prefecture.id) ?? []) {
      const current = assigned.get(id);
      if (!current) continue;
      neighborPhotos.add(current.photoId);
      neighborKeys.add(`${current.photoId}:${current.cropId}`);
    }
    const index = TOUYU_PREFECTURES.findIndex((item) => item.id === prefecture.id);
    const preferredCrop = TOUYU_FV_CROPS[index % TOUYU_FV_CROPS.length];
    const photoOrder = TOUYU_WORK_PHOTOS.slice(index % TOUYU_WORK_PHOTOS.length).concat(
      TOUYU_WORK_PHOTOS.slice(0, index % TOUYU_WORK_PHOTOS.length),
    );
    const cropOrder = [
      preferredCrop,
      ...TOUYU_FV_CROPS.filter((crop) => crop.id !== preferredCrop.id),
    ];
    let best: TouyuFv | null = null;
    let bestScore = 99;
    for (const photo of photoOrder) {
      for (const crop of cropOrder) {
        const key = `${photo.id}:${crop.id}`;
        if (neighborKeys.has(key)) continue;
        const score = (neighborPhotos.has(photo.id) ? 2 : 0) + (crop.id === preferredCrop.id ? 0 : 1);
        if (score < bestScore) {
          bestScore = score;
          best = {
            photoId: photo.id,
            cropId: crop.id,
            src: photo.src,
            alt: `${prefecture.name}の先頭写真。${photo.alt}`,
            caption: photo.caption,
            className: crop.className,
          };
          if (score === 0) break;
        }
      }
      if (bestScore === 0) break;
    }
    if (!best) throw new Error(`No first-view photo for ${prefecture.id}`);
    assigned.set(prefecture.id, best);
  }
  const spotlight = ['osaka', 'miyagi', 'niigata', 'fukuoka'];
  const seenSpotlight = new Set<string>();
  for (const id of spotlight) {
    const current = assigned.get(id);
    const prefecture = TOUYU_PREFECTURES.find((item) => item.id === id);
    if (!current || !prefecture) continue;
    if (!seenSpotlight.has(current.photoId)) {
      seenSpotlight.add(current.photoId);
      continue;
    }
    const blocked = new Set<string>();
    for (const neighborId of edges.get(id) ?? []) {
      const neighbor = assigned.get(neighborId);
      if (neighbor) blocked.add(neighbor.photoId);
    }
    const photo = TOUYU_WORK_PHOTOS.find((item) => !seenSpotlight.has(item.id) && !blocked.has(item.id));
    if (!photo) continue;
    assigned.set(id, {
      ...current,
      photoId: photo.id,
      src: photo.src,
      alt: `${prefecture.name}の先頭写真。${photo.alt}`,
      caption: photo.caption,
    });
    seenSpotlight.add(photo.id);
  }
  return assigned;
}

const FV_BY_ID = assignFirstViews();

export function touyuFv(prefecture: TouyuPrefecture): TouyuFv {
  const fv = FV_BY_ID.get(prefecture.id);
  if (!fv) throw new Error(`Missing first-view photo for ${prefecture.id}`);
  return fv;
}

export function touyuGallery(prefecture: TouyuPrefecture): {
  src: string;
  alt: string;
  caption: string;
}[] {
  const index = TOUYU_PREFECTURES.findIndex((item) => item.id === prefecture.id);
  const photos = TOUYU_WORK_PHOTOS.map((photo) => ({
    src: photo.src,
    alt: `${prefecture.name}の作業写真。${photo.alt}`,
    caption: photo.caption,
  }));
  const start = index % photos.length;
  const rotated = photos.slice(start).concat(photos.slice(0, start));
  if (index % 3 === 1) {
    const [first, second, ...rest] = rotated;
    return [second, first, ...rest];
  }
  if (index % 3 === 2) return [...rotated].reverse();
  return rotated;
}
