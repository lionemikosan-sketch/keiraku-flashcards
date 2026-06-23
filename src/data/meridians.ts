import type { Meridian, MeridianId, PointCard } from '@/types';

// ───────────────────────────────────────────────────────────────────────────
// 経絡メタ情報
// ───────────────────────────────────────────────────────────────────────────
export const MERIDIANS: Record<MeridianId, Meridian> = {
  PC: {
    id: 'PC',
    fullName: '手の厥陰心包経',
    shortName: '心包経',
    tag: '心包',
    limbGroup: '上肢',
    element: '厥陰 / 火',
    accent: 'pc',
  },
  TE: {
    id: 'TE',
    fullName: '手の少陽三焦経',
    shortName: '三焦経',
    tag: '三焦',
    limbGroup: '上肢',
    element: '少陽 / 相火',
    accent: 'te',
  },
  GB: {
    id: 'GB',
    fullName: '足の少陽胆経',
    shortName: '胆経',
    tag: '胆',
    limbGroup: '下肢',
    element: '少陽 / 木',
    accent: 'gb',
  },
  LR: {
    id: 'LR',
    fullName: '足の厥陰肝経',
    shortName: '肝経',
    tag: '肝',
    limbGroup: '下肢',
    element: '厥陰 / 木',
    accent: 'lr',
  },
};

/** 経絡の表示順 */
export const MERIDIAN_ORDER: MeridianId[] = ['PC', 'TE', 'GB', 'LR'];

// ───────────────────────────────────────────────────────────────────────────
// 経穴カード（31枚）= 出題データの正
// 同じ経穴に複数の要穴属性がある場合は 1 カードにまとめている。
// 新しい経穴を追加するときはこの配列に 1 オブジェクト足すだけでよい。
// ───────────────────────────────────────────────────────────────────────────
export const POINT_CARDS: PointCard[] = [
  // ── 1) 手の厥陰心包経（上肢） ──────────────────────────────
  {
    id: 'PC3', code: 'PC3', meridianId: 'PC', limbGroup: '上肢',
    pointName: '曲沢', pointReading: 'きょくたく',
    keyAttributes: [{ label: '合水穴', category: '合穴', element: '水' }],
  },
  {
    id: 'PC4', code: 'PC4', meridianId: 'PC', limbGroup: '上肢',
    pointName: '郄門', pointReading: 'げきもん',
    keyAttributes: [{ label: '郄穴', category: '郄穴' }],
  },
  {
    id: 'PC5', code: 'PC5', meridianId: 'PC', limbGroup: '上肢',
    pointName: '間使', pointReading: 'かんし',
    keyAttributes: [{ label: '経金穴', category: '経穴', element: '金' }],
  },
  {
    id: 'PC6', code: 'PC6', meridianId: 'PC', limbGroup: '上肢',
    pointName: '内関', pointReading: 'ないかん',
    keyAttributes: [
      { label: '絡穴', category: '絡穴' },
      { label: '八脈交会穴（陰維脈）', category: '八脈交会穴', note: '陰維脈' },
    ],
  },
  {
    id: 'PC7', code: 'PC7', meridianId: 'PC', limbGroup: '上肢',
    pointName: '大陵', pointReading: 'だいりょう',
    keyAttributes: [
      { label: '兪土穴', category: '兪穴', element: '土' },
      { label: '原穴', category: '原穴' },
    ],
  },
  {
    id: 'PC8', code: 'PC8', meridianId: 'PC', limbGroup: '上肢',
    pointName: '労宮', pointReading: 'ろうきゅう',
    keyAttributes: [{ label: '滎火穴', category: '滎穴', element: '火' }],
  },
  {
    id: 'PC9', code: 'PC9', meridianId: 'PC', limbGroup: '上肢',
    pointName: '中衝', pointReading: 'ちゅうしょう',
    keyAttributes: [{ label: '井木穴', category: '井穴', element: '木' }],
  },

  // ── 2) 手の少陽三焦経（上肢） ──────────────────────────────
  {
    id: 'TE1', code: 'TE1', meridianId: 'TE', limbGroup: '上肢',
    pointName: '関衝', pointReading: 'かんしょう',
    keyAttributes: [{ label: '井金穴', category: '井穴', element: '金' }],
  },
  {
    id: 'TE2', code: 'TE2', meridianId: 'TE', limbGroup: '上肢',
    pointName: '液門', pointReading: 'えきもん',
    keyAttributes: [{ label: '滎水穴', category: '滎穴', element: '水' }],
  },
  {
    id: 'TE3', code: 'TE3', meridianId: 'TE', limbGroup: '上肢',
    pointName: '中渚', pointReading: 'ちゅうしょ',
    keyAttributes: [{ label: '兪木穴', category: '兪穴', element: '木' }],
  },
  {
    id: 'TE4', code: 'TE4', meridianId: 'TE', limbGroup: '上肢',
    pointName: '陽池', pointReading: 'ようち',
    keyAttributes: [{ label: '原穴', category: '原穴' }],
  },
  {
    id: 'TE5', code: 'TE5', meridianId: 'TE', limbGroup: '上肢',
    pointName: '外関', pointReading: 'がいかん',
    keyAttributes: [
      { label: '絡穴', category: '絡穴' },
      { label: '八脈交会穴（陽維脈）', category: '八脈交会穴', note: '陽維脈' },
    ],
  },
  {
    id: 'TE6', code: 'TE6', meridianId: 'TE', limbGroup: '上肢',
    pointName: '支溝', pointReading: 'しこう',
    keyAttributes: [{ label: '経火穴', category: '経穴', element: '火' }],
  },
  {
    id: 'TE7', code: 'TE7', meridianId: 'TE', limbGroup: '上肢',
    pointName: '会宗', pointReading: 'えそう',
    keyAttributes: [{ label: '郄穴', category: '郄穴' }],
  },
  {
    id: 'TE10', code: 'TE10', meridianId: 'TE', limbGroup: '上肢',
    pointName: '天井', pointReading: 'てんせい',
    keyAttributes: [{ label: '合土穴', category: '合穴', element: '土' }],
  },

  // ── 3) 足の少陽胆経（下肢） ──────────────────────────────
  {
    id: 'GB34', code: 'GB34', meridianId: 'GB', limbGroup: '下肢',
    pointName: '陽陵泉', pointReading: 'ようりょうせん',
    keyAttributes: [
      { label: '合土穴', category: '合穴', element: '土' },
      { label: '筋会', category: '八会穴', note: '筋' },
      { label: '下合穴（胆）', category: '下合穴', note: '胆' },
    ],
  },
  {
    id: 'GB36', code: 'GB36', meridianId: 'GB', limbGroup: '下肢',
    pointName: '外丘', pointReading: 'がいきゅう',
    keyAttributes: [{ label: '郄穴', category: '郄穴' }],
  },
  {
    id: 'GB37', code: 'GB37', meridianId: 'GB', limbGroup: '下肢',
    pointName: '光明', pointReading: 'こうめい',
    keyAttributes: [{ label: '絡穴', category: '絡穴' }],
  },
  {
    id: 'GB38', code: 'GB38', meridianId: 'GB', limbGroup: '下肢',
    pointName: '陽輔', pointReading: 'ようほ',
    keyAttributes: [{ label: '経火穴', category: '経穴', element: '火' }],
  },
  {
    id: 'GB39', code: 'GB39', meridianId: 'GB', limbGroup: '下肢',
    pointName: '懸鐘', pointReading: 'けんしょう',
    keyAttributes: [{ label: '髄会', category: '八会穴', note: '髄' }],
  },
  {
    id: 'GB40', code: 'GB40', meridianId: 'GB', limbGroup: '下肢',
    pointName: '丘墟', pointReading: 'きゅうきょ',
    keyAttributes: [{ label: '原穴', category: '原穴' }],
  },
  {
    id: 'GB41', code: 'GB41', meridianId: 'GB', limbGroup: '下肢',
    pointName: '足臨泣', pointReading: 'あしりんきゅう',
    keyAttributes: [
      { label: '兪木穴', category: '兪穴', element: '木' },
      { label: '八脈交会穴（帯脈）', category: '八脈交会穴', note: '帯脈' },
    ],
  },
  {
    id: 'GB43', code: 'GB43', meridianId: 'GB', limbGroup: '下肢',
    pointName: '侠谿', pointReading: 'きょうけい',
    keyAttributes: [{ label: '滎水穴', category: '滎穴', element: '水' }],
  },
  {
    id: 'GB44', code: 'GB44', meridianId: 'GB', limbGroup: '下肢',
    pointName: '足竅陰', pointReading: 'あしきょういん',
    keyAttributes: [{ label: '井金穴', category: '井穴', element: '金' }],
  },

  // ── 4) 足の厥陰肝経（下肢） ──────────────────────────────
  {
    id: 'LR1', code: 'LR1', meridianId: 'LR', limbGroup: '下肢',
    pointName: '大敦', pointReading: 'だいとん',
    keyAttributes: [{ label: '井木穴', category: '井穴', element: '木' }],
  },
  {
    id: 'LR2', code: 'LR2', meridianId: 'LR', limbGroup: '下肢',
    pointName: '行間', pointReading: 'こうかん',
    keyAttributes: [{ label: '滎火穴', category: '滎穴', element: '火' }],
  },
  {
    id: 'LR3', code: 'LR3', meridianId: 'LR', limbGroup: '下肢',
    pointName: '太衝', pointReading: 'たいしょう',
    keyAttributes: [
      { label: '兪土穴', category: '兪穴', element: '土' },
      { label: '原穴', category: '原穴' },
    ],
  },
  {
    id: 'LR4', code: 'LR4', meridianId: 'LR', limbGroup: '下肢',
    pointName: '中封', pointReading: 'ちゅうほう',
    keyAttributes: [{ label: '経金穴', category: '経穴', element: '金' }],
  },
  {
    id: 'LR5', code: 'LR5', meridianId: 'LR', limbGroup: '下肢',
    pointName: '蠡溝', pointReading: 'れいこう',
    keyAttributes: [{ label: '絡穴', category: '絡穴' }],
  },
  {
    id: 'LR6', code: 'LR6', meridianId: 'LR', limbGroup: '下肢',
    pointName: '中都', pointReading: 'ちゅうと',
    keyAttributes: [{ label: '郄穴', category: '郄穴' }],
  },
  {
    id: 'LR8', code: 'LR8', meridianId: 'LR', limbGroup: '下肢',
    pointName: '曲泉', pointReading: 'きょくせん',
    keyAttributes: [{ label: '合水穴', category: '合穴', element: '水' }],
  },
];

/** id から経穴カードを引く */
export const POINT_BY_ID: Record<string, PointCard> = Object.fromEntries(
  POINT_CARDS.map((c) => [c.id, c]),
);
