import type { CardProgress, MeridianId, Mode, Order } from '@/types';
import { POINT_CARDS } from '@/data/meridians';
import { ATTRIBUTE_CARDS } from '@/data/attributeGroups';

/** Fisher–Yates シャッフル（非破壊） */
export function shuffle<T>(arr: readonly T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** モードA：選択した経絡に属する経穴カードの id 一覧 */
export function pointIdsForMeridians(selected: MeridianId[]): string[] {
  return POINT_CARDS.filter((c) => selected.includes(c.meridianId)).map((c) => c.id);
}

/** 学習セッションのカード id 一覧を作る */
export function buildStudyCardIds(
  mode: Mode,
  selectedMeridians: MeridianId[],
  order: Order,
): string[] {
  const base =
    mode === 'A' ? pointIdsForMeridians(selectedMeridians) : ATTRIBUTE_CARDS.map((c) => c.id);
  return order === 'random' ? shuffle(base) : base;
}

/** 復習セッション：当該デッキで status==='forgot' のカード id（順番は維持） */
export function buildReviewCardIds(
  mode: Mode,
  deckProgress: Record<string, CardProgress>,
): string[] {
  const base = mode === 'A' ? POINT_CARDS.map((c) => c.id) : ATTRIBUTE_CARDS.map((c) => c.id);
  return base.filter((id) => deckProgress[id]?.status === 'forgot');
}

/** デッキ全体の id 一覧 */
export function allCardIds(mode: Mode): string[] {
  return mode === 'A' ? POINT_CARDS.map((c) => c.id) : ATTRIBUTE_CARDS.map((c) => c.id);
}
