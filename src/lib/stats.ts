import type {
  CardProgress,
  MeridianId,
  ProgressSummary,
  Status,
} from '@/types';
import { POINT_CARDS } from '@/data/meridians';
import { MERIDIAN_ORDER } from '@/data/meridians';
import { dateKeyOffset } from '@/lib/format';

const EMPTY: CardProgress = { status: 'new', lastReviewedAt: null, reviewCount: 0, forgotCount: 0 };

/** 与えられた id 群について状態を集計する */
export function summarize(
  deckProgress: Record<string, CardProgress>,
  ids: string[],
): ProgressSummary {
  const counts: Record<Status, number> = { new: 0, forgot: 0, known: 0, perfect: 0 };
  for (const id of ids) {
    const p = deckProgress[id] ?? EMPTY;
    counts[p.status]++;
  }
  const total = ids.length;
  const studied = counts.forgot + counts.known + counts.perfect;
  return {
    total,
    studied,
    forgot: counts.forgot,
    known: counts.known,
    perfect: counts.perfect,
    new: counts.new,
    rate: total === 0 ? 0 : Math.round((studied / total) * 100),
  };
}

/** モードA：経絡ごとの集計 */
export function perMeridianSummary(
  deckProgress: Record<string, CardProgress>,
): Record<MeridianId, ProgressSummary> {
  const out = {} as Record<MeridianId, ProgressSummary>;
  for (const m of MERIDIAN_ORDER) {
    const ids = POINT_CARDS.filter((c) => c.meridianId === m).map((c) => c.id);
    out[m] = summarize(deckProgress, ids);
  }
  return out;
}

/** 今日の学習枚数 */
export function todayCount(studyLog: Record<string, number>): number {
  return studyLog[dateKeyOffset(0)] ?? 0;
}

/** 連続学習日数（今日 or 昨日を起点に遡る） */
export function computeStreak(studyLog: Record<string, number>): number {
  const hasToday = (studyLog[dateKeyOffset(0)] ?? 0) > 0;
  let streak = 0;
  // 今日まだなら昨日を起点に（連続を切らさない猶予）
  let offset = hasToday ? 0 : -1;
  while ((studyLog[dateKeyOffset(offset)] ?? 0) > 0) {
    streak++;
    offset--;
  }
  return streak;
}

export interface WeakEntry {
  id: string;
  forgotCount: number;
  status: Status;
}

/** 苦手カードランキング（忘れた回数の多い順 → 現在 forgot を優先） */
export function weakRanking(
  deckProgress: Record<string, CardProgress>,
  ids: string[],
  limit = 5,
): WeakEntry[] {
  return ids
    .map((id) => {
      const p = deckProgress[id] ?? EMPTY;
      return { id, forgotCount: p.forgotCount, status: p.status };
    })
    .filter((e) => e.forgotCount > 0 || e.status === 'forgot')
    .sort((a, b) => {
      if (b.forgotCount !== a.forgotCount) return b.forgotCount - a.forgotCount;
      const rank = (s: Status) => (s === 'forgot' ? 0 : 1);
      return rank(a.status) - rank(b.status);
    })
    .slice(0, limit);
}

/** 直近 N 日の学習枚数（古い→新しい） */
export function recentDays(studyLog: Record<string, number>, days = 7): { key: string; count: number }[] {
  const out: { key: string; count: number }[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const key = dateKeyOffset(-i);
    out.push({ key, count: studyLog[key] ?? 0 });
  }
  return out;
}
