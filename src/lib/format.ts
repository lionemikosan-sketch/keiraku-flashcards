import type { MeridianId, Status } from '@/types';

/** ローカル日付の YYYY-MM-DD キー */
export function dateKey(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/** n 日前の日付キー */
export function dateKeyOffset(offset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return dateKey(d);
}

export const STATUS_LABEL: Record<Status, string> = {
  new: '未学習',
  forgot: '忘れた',
  known: '覚えた',
  perfect: '完璧',
};

/** 状態ごとの配色（Tailwind 互換の HEX / クラスはコンポーネント側で利用） */
export const STATUS_COLOR: Record<Status, string> = {
  new: '#6b7280',
  forgot: '#fb5b78',
  known: '#38bdf8',
  perfect: '#fbbf24',
};

export const MERIDIAN_HEX: Record<MeridianId, string> = {
  PC: '#fb5b78',
  TE: '#f5a524',
  GB: '#1fd29b',
  LR: '#a78bfa',
};

/** Tailwind の text/bg/border などに使うアクセントキー */
export const MERIDIAN_ACCENT: Record<MeridianId, 'pc' | 'te' | 'gb' | 'lr'> = {
  PC: 'pc',
  TE: 'te',
  GB: 'gb',
  LR: 'lr',
};
