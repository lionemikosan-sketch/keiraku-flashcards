import type {
  AttributeCard,
  AttributeCategory,
  AttributeAnswer,
  MeridianId,
} from '@/types';
import { POINT_CARDS, MERIDIAN_ORDER } from './meridians';

// ───────────────────────────────────────────────────────────────────────────
// モードB（要穴 → 経穴）の集約カード、および要穴表マトリクスを
// 経穴データ（POINT_CARDS）から自動生成する。データの二重管理を避ける。
// ───────────────────────────────────────────────────────────────────────────

/** カテゴリの表示順 */
export const CATEGORY_ORDER: AttributeCategory[] = [
  '井穴',
  '滎穴',
  '兪穴',
  '経穴',
  '合穴',
  '原穴',
  '絡穴',
  '郄穴',
  '八脈交会穴',
  '下合穴',
  '八会穴',
];

/** カテゴリのメタ（見出し・読み・役割） */
export const CATEGORY_META: Record<
  AttributeCategory,
  { title: string; subtitle: string; short: string }
> = {
  井穴: { title: '井穴', subtitle: 'せいけつ ｜ 脈気の出る所', short: '井' },
  滎穴: { title: '滎穴', subtitle: 'えいけつ ｜ 脈気の溜まる所', short: '滎' },
  兪穴: { title: '兪穴', subtitle: 'ゆけつ ｜ 脈気の注ぐ所', short: '兪' },
  経穴: { title: '経穴', subtitle: 'けいけつ ｜ 脈気の行く所', short: '経' },
  合穴: { title: '合穴', subtitle: 'ごうけつ ｜ 脈気の入る所', short: '合' },
  原穴: { title: '原穴', subtitle: 'げんけつ ｜ 原気の留まる所', short: '原' },
  絡穴: { title: '絡穴', subtitle: 'らくけつ ｜ 表裏の経をつなぐ', short: '絡' },
  郄穴: { title: '郄穴', subtitle: 'げきけつ ｜ 急性症状の反応点', short: '郄' },
  八脈交会穴: {
    title: '八脈交会穴',
    subtitle: 'はちみゃくこうえけつ ｜ 奇経八脈に通じる',
    short: '交',
  },
  下合穴: { title: '下合穴', subtitle: 'げごうけつ ｜ 六腑の治療点', short: '下' },
  八会穴: { title: '八会穴', subtitle: 'はちえけつ ｜ 八つの会する所', short: '会' },
};

/** カテゴリごとのアクセント色（モードB・要穴表で使用） */
export const CATEGORY_ACCENT: Record<AttributeCategory, string> = {
  井穴: '#60a5fa',
  滎穴: '#fb7185',
  兪穴: '#34d399',
  経穴: '#a78bfa',
  合穴: '#fbbf24',
  原穴: '#f472b6',
  絡穴: '#22d3ee',
  郄穴: '#fb923c',
  八脈交会穴: '#c084fc',
  下合穴: '#4ade80',
  八会穴: '#facc15',
};

/** 答えに添える補足（五兪穴は五行、その他は note）を求める */
function detailFor(category: AttributeCategory, element?: string, note?: string): string | undefined {
  if (['井穴', '滎穴', '兪穴', '経穴', '合穴'].includes(category)) return element;
  return note;
}

type CategoryGroups = Record<AttributeCategory, AttributeAnswer[]>;

function emptyGroups(): CategoryGroups {
  const o = {} as CategoryGroups;
  for (const c of CATEGORY_ORDER) o[c] = [];
  return o;
}

const meridianRank = {} as Record<MeridianId, number>;
MERIDIAN_ORDER.forEach((m, i) => {
  meridianRank[m] = i;
});

/** カテゴリ → 該当経穴（経絡順）。モードBの解答に使う。 */
function collectGroups(): CategoryGroups {
  const groups = emptyGroups();
  for (const card of POINT_CARDS) {
    for (const attr of card.keyAttributes) {
      groups[attr.category].push({
        code: card.code,
        pointName: card.pointName,
        pointReading: card.pointReading,
        meridianId: card.meridianId,
        detail: detailFor(attr.category, attr.element, attr.note),
      });
    }
  }
  for (const cat of CATEGORY_ORDER) {
    groups[cat].sort((a, b) => meridianRank[a.meridianId] - meridianRank[b.meridianId]);
  }
  return groups;
}

const GROUPS = collectGroups();

/** モードB（要穴 → 経穴）の集約カード */
export const ATTRIBUTE_CARDS: AttributeCard[] = CATEGORY_ORDER.filter(
  (cat) => GROUPS[cat].length > 0,
).map((cat) => ({
  id: `B:${cat}`,
  category: cat,
  title: CATEGORY_META[cat].title,
  subtitle: CATEGORY_META[cat].subtitle,
  answers: GROUPS[cat],
}));

export const ATTRIBUTE_BY_ID: Record<string, AttributeCard> = Object.fromEntries(
  ATTRIBUTE_CARDS.map((c) => [c.id, c]),
);

// ───────────────────────────────────────────────────────────────────────────
// 要穴表（経絡 × 要穴カテゴリ）のマトリクス
// ───────────────────────────────────────────────────────────────────────────
export type MatrixCell = AttributeAnswer[];
export type Matrix = Record<MeridianId, Partial<Record<AttributeCategory, MatrixCell>>>;

export function buildMatrix(): Matrix {
  const matrix = {} as Matrix;
  for (const m of MERIDIAN_ORDER) matrix[m] = {};
  for (const card of POINT_CARDS) {
    for (const attr of card.keyAttributes) {
      const row = matrix[card.meridianId];
      (row[attr.category] ??= []).push({
        code: card.code,
        pointName: card.pointName,
        pointReading: card.pointReading,
        meridianId: card.meridianId,
        detail: detailFor(attr.category, attr.element, attr.note),
      });
    }
  }
  return matrix;
}

/** 要穴表で表示する列（八脈交会穴などは縦に細いので末尾へ） */
export const MATRIX_COLUMNS: AttributeCategory[] = [
  '井穴',
  '滎穴',
  '兪穴',
  '経穴',
  '合穴',
  '原穴',
  '絡穴',
  '郄穴',
  '八脈交会穴',
  '八会穴',
  '下合穴',
];
