import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CardProgress, MeridianId, Mode, Order, Status } from '@/types';
import { dateKey } from '@/lib/format';

export type Route = 'home' | 'study' | 'progress' | 'reference';
export type SessionSource = 'study' | 'review';

export interface SessionConfig {
  deck: Mode;
  cardIds: string[];
  source: SessionSource;
}

const DEFAULT_PROGRESS: CardProgress = {
  status: 'new',
  lastReviewedAt: null,
  reviewCount: 0,
  forgotCount: 0,
};

interface PersistedState {
  progress: Record<Mode, Record<string, CardProgress>>;
  studyLog: Record<string, number>;
  mode: Mode;
  selectedMeridians: MeridianId[];
  order: Order;
  soundEnabled: boolean;
}

interface StoreState extends PersistedState {
  // ─ 一時的な UI 状態（永続化しない） ─
  route: Route;
  session: SessionConfig | null;

  // ─ 設定 ─
  setMode: (mode: Mode) => void;
  setOrder: (order: Order) => void;
  toggleMeridian: (id: MeridianId) => void;
  setMeridians: (ids: MeridianId[]) => void;
  toggleSound: () => void;

  // ─ ナビゲーション / セッション ─
  setRoute: (route: Route) => void;
  startSession: (session: SessionConfig) => void;
  endSession: () => void;

  // ─ 進捗 ─
  getProgress: (deck: Mode, cardId: string) => CardProgress;
  recordStatus: (deck: Mode, cardId: string, status: Status) => void;
  resetDeck: (deck: Mode) => void;
  resetAll: () => void;
}

const ALL_MERIDIANS: MeridianId[] = ['PC', 'TE', 'GB', 'LR'];

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      progress: { A: {}, B: {} },
      studyLog: {},
      mode: 'A',
      selectedMeridians: [...ALL_MERIDIANS],
      order: 'sequential',
      soundEnabled: true,

      route: 'home',
      session: null,

      setMode: (mode) => set({ mode }),
      setOrder: (order) => set({ order }),
      toggleMeridian: (id) =>
        set((s) => {
          const has = s.selectedMeridians.includes(id);
          let next = has
            ? s.selectedMeridians.filter((m) => m !== id)
            : [...s.selectedMeridians, id];
          if (next.length === 0) next = [id]; // 最低1つは選択
          // 経絡順を保つ
          next = ALL_MERIDIANS.filter((m) => next.includes(m));
          return { selectedMeridians: next };
        }),
      setMeridians: (ids) =>
        set({
          selectedMeridians: ALL_MERIDIANS.filter((m) => ids.includes(m)),
        }),
      toggleSound: () => set((s) => ({ soundEnabled: !s.soundEnabled })),

      setRoute: (route) => set({ route }),
      startSession: (session) => set({ session, route: 'study' }),
      endSession: () => set({ session: null }),

      getProgress: (deck, cardId) => get().progress[deck][cardId] ?? DEFAULT_PROGRESS,

      recordStatus: (deck, cardId, status) =>
        set((s) => {
          const prev = s.progress[deck][cardId] ?? DEFAULT_PROGRESS;
          const deckProg: Record<string, CardProgress> = {
            ...s.progress[deck],
            [cardId]: {
              status,
              lastReviewedAt: Date.now(),
              reviewCount: prev.reviewCount + 1,
              forgotCount: prev.forgotCount + (status === 'forgot' ? 1 : 0),
            },
          };
          const today = dateKey();
          return {
            progress: { ...s.progress, [deck]: deckProg },
            studyLog: { ...s.studyLog, [today]: (s.studyLog[today] ?? 0) + 1 },
          };
        }),

      resetDeck: (deck) =>
        set((s) => ({ progress: { ...s.progress, [deck]: {} } })),

      resetAll: () => set({ progress: { A: {}, B: {} }, studyLog: {} }),
    }),
    {
      name: 'keiraku-flashcards-v1',
      version: 1,
      partialize: (s): PersistedState => ({
        progress: s.progress,
        studyLog: s.studyLog,
        mode: s.mode,
        selectedMeridians: s.selectedMeridians,
        order: s.order,
        soundEnabled: s.soundEnabled,
      }),
    },
  ),
);
