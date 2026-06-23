import { Play, Shuffle, ArrowRight, ListOrdered, RotateCcw, Flame, CalendarCheck2, Layers, BookOpenCheck } from 'lucide-react';
import { useStore } from '@/store/useStore';
import type { Mode, Order, MeridianId } from '@/types';
import { MERIDIANS, MERIDIAN_ORDER, POINT_CARDS } from '@/data/meridians';
import { ATTRIBUTE_CARDS } from '@/data/attributeGroups';
import { MERIDIAN_HEX, STATUS_COLOR, STATUS_LABEL } from '@/lib/format';
import { buildReviewCardIds, buildStudyCardIds, pointIdsForMeridians, allCardIds } from '@/lib/session';
import { summarize, todayCount, computeStreak } from '@/lib/stats';
import { sound } from '@/lib/sound';
import { Button } from '@/components/ui/Button';
import { Panel } from '@/components/ui/Panel';
import { Segmented } from '@/components/ui/Segmented';
import { ProgressRing } from '@/components/ui/ProgressRing';

export function HomeScreen() {
  const { mode, order, selectedMeridians, progress, studyLog } = useStore();
  const { setMode, setOrder, toggleMeridian, setMeridians, startSession } = useStore();

  const deckProgress = progress[mode];
  const scopeIds =
    mode === 'A' ? pointIdsForMeridians(selectedMeridians) : allCardIds('B');
  const summary = summarize(deckProgress, scopeIds);
  const forgotIds = buildReviewCardIds(mode, deckProgress);
  const today = todayCount(studyLog);
  const streak = computeStreak(studyLog);

  const startStudy = () => {
    const ids = buildStudyCardIds(mode, selectedMeridians, order);
    if (ids.length) startSession({ deck: mode, cardIds: ids, source: 'study' });
  };
  const startReview = () => {
    if (forgotIds.length) startSession({ deck: mode, cardIds: forgotIds, source: 'review' });
  };

  const allSelected = selectedMeridians.length === MERIDIAN_ORDER.length;

  const segments = summary.total
    ? [
        { value: summary.perfect / summary.total, color: STATUS_COLOR.perfect },
        { value: summary.known / summary.total, color: STATUS_COLOR.known },
        { value: summary.forgot / summary.total, color: STATUS_COLOR.forgot },
      ]
    : [];

  return (
    <div className="mx-auto max-w-5xl px-4 pb-24 pt-8 sm:px-6">
      {/* ── ヒーロー ───────────────────────────── */}
      <section className="animate-fade-up">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-white/5 px-3 py-1 text-[11px] font-medium tracking-[0.16em] text-paper/45 ring-1 ring-white/10">
            四肢末端の要穴 · 全{POINT_CARDS.length}穴
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1 text-[11px] font-medium text-paper/55 ring-1 ring-white/10">
            <CalendarCheck2 size={12} /> 今日 {today} 枚
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1 text-[11px] font-medium text-paper/55 ring-1 ring-white/10">
            <Flame size={12} className={streak > 0 ? 'text-te' : ''} /> {streak} 日連続
          </span>
        </div>
        <h1 className="font-display mt-5 text-4xl font-semibold leading-tight tracking-tight text-paper sm:text-5xl">
          要穴を、<span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(100deg,#fb5b78,#f5a524,#1fd29b,#a78bfa)' }}>セットで</span>。
        </h1>
        <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-paper/55">
          心包・三焦・胆・肝の要穴を、忘れたものだけ効率よく。タップでめくって、3段階で記録するだけ。
        </p>
      </section>

      <div className="mt-8 grid gap-5">
        {/* ── 学習設定 ───────────────────────── */}
        <Panel className="animate-fade-up">
          <div className="space-y-6">
            <div>
              <Label icon={<Layers size={14} />} text="出題モード" />
              <Segmented<Mode>
                className="mt-2 w-full"
                value={mode}
                onChange={setMode}
                options={[
                  { value: 'A', label: '経穴 → 要穴' },
                  { value: 'B', label: '要穴 → 経穴' },
                ]}
              />
              <p className="mt-2 text-[12.5px] leading-relaxed text-paper/40">
                {mode === 'A'
                  ? '経穴名を見て、その要穴属性を答えます。'
                  : '要穴属性を見て、該当する経穴をすべて答えます（経絡をまたいで暗記）。'}
              </p>
            </div>

            <div>
              <Label icon={<ListOrdered size={14} />} text="出題順" />
              <Segmented<Order>
                className="mt-2 w-full"
                value={order}
                onChange={setOrder}
                options={[
                  { value: 'sequential', label: '順番' },
                  { value: 'random', label: 'ランダム' },
                ]}
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <Label icon={<BookOpenCheck size={14} />} text="経絡フィルター" />
                <button
                  disabled={mode === 'B'}
                  onClick={() => {
                    sound.tap();
                    setMeridians(allSelected ? ['PC'] : [...MERIDIAN_ORDER]);
                  }}
                  className="text-xs font-medium text-paper/45 hover:text-paper disabled:opacity-30"
                >
                  {allSelected ? '個別に選ぶ' : '全部'}
                </button>
              </div>
              <div className={`mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4 ${mode === 'B' ? 'pointer-events-none opacity-35' : ''}`}>
                {MERIDIAN_ORDER.map((id) => (
                  <MeridianChip
                    key={id}
                    id={id}
                    active={selectedMeridians.includes(id)}
                    onClick={() => {
                      sound.tap();
                      toggleMeridian(id);
                    }}
                  />
                ))}
              </div>
              {mode === 'B' && (
                <p className="mt-2 text-[12.5px] text-paper/40">
                  モードBは全経絡の要穴（{ATTRIBUTE_CARDS.length}種）をまとめて出題します。
                </p>
              )}
            </div>
          </div>
        </Panel>

        {/* ── サマリー & 開始 ───────────────────── */}
        <div className="flex flex-col gap-5">
          <Panel className="animate-fade-up">
            <div className="flex items-center gap-5">
              <ProgressRing segments={segments} size={120} stroke={11}>
                <div className="text-center">
                  <div className="font-display text-3xl font-semibold leading-none text-paper">
                    {summary.rate}
                    <span className="text-base text-paper/45">%</span>
                  </div>
                  <div className="mt-1 text-[10px] tracking-widest text-paper/35">達成率</div>
                </div>
              </ProgressRing>
              <div className="flex-1 space-y-2">
                <LegendRow color={STATUS_COLOR.perfect} label={STATUS_LABEL.perfect} n={summary.perfect} />
                <LegendRow color={STATUS_COLOR.known} label={STATUS_LABEL.known} n={summary.known} />
                <LegendRow color={STATUS_COLOR.forgot} label={STATUS_LABEL.forgot} n={summary.forgot} />
                <LegendRow color={STATUS_COLOR.new} label={STATUS_LABEL.new} n={summary.new} />
              </div>
            </div>
          </Panel>

          <Panel className="animate-fade-up">
            <Button variant="primary" size="lg" className="w-full" onClick={startStudy}>
              <Play size={20} fill="currentColor" />
              学習を始める
              <span className="ml-1 rounded-md bg-ink-950/10 px-1.5 py-0.5 text-xs font-semibold">
                {scopeIds.length}枚
              </span>
            </Button>
            <button
              onClick={() => {
                sound.tap();
                startReview();
              }}
              disabled={forgotIds.length === 0}
              className="press tap-highlight-none mt-3 flex w-full items-center justify-center gap-2 rounded-2xl border border-pc/30 bg-pc/10 px-5 py-3.5 text-[15px] font-semibold text-pc transition-colors hover:bg-pc/15 disabled:cursor-not-allowed disabled:opacity-35"
            >
              <RotateCcw size={18} />
              忘れたカードを復習
              <span className="rounded-md bg-pc/20 px-1.5 py-0.5 text-xs">{forgotIds.length}枚</span>
              <ArrowRight size={16} className="opacity-70" />
            </button>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-[12px] text-paper/35">
              {order === 'random' ? <Shuffle size={12} /> : <ListOrdered size={12} />}
              {order === 'random' ? 'ランダム出題' : '順番に出題'} · {mode === 'A' ? '経穴→要穴' : '要穴→経穴'}
            </p>
          </Panel>
        </div>
      </div>
    </div>
  );
}

function Label({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-paper/45">
      {icon}
      {text}
    </div>
  );
}

function LegendRow({ color, label, n }: { color: string; label: string; n: number }) {
  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}80` }} />
      <span className="text-paper/60">{label}</span>
      <span className="ml-auto font-display text-base font-semibold text-paper/90">{n}</span>
    </div>
  );
}

function MeridianChip({ id, active, onClick }: { id: MeridianId; active: boolean; onClick: () => void }) {
  const m = MERIDIANS[id];
  const hex = MERIDIAN_HEX[id];
  const count = POINT_CARDS.filter((c) => c.meridianId === id).length;
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className="press tap-highlight-none flex items-center gap-2 rounded-2xl border px-3 py-2.5 text-left transition-all"
      style={{
        borderColor: active ? hex : 'rgba(255,255,255,0.1)',
        backgroundColor: active ? `${hex}1f` : 'rgba(255,255,255,0.02)',
        boxShadow: active ? `inset 0 0 0 1px ${hex}55` : 'none',
      }}
    >
      <span
        className="h-2.5 w-2.5 shrink-0 rounded-full"
        style={{ backgroundColor: hex, boxShadow: active ? `0 0 10px ${hex}` : 'none', opacity: active ? 1 : 0.4 }}
      />
      <span className="flex flex-col leading-tight">
        <span className={`text-sm font-semibold ${active ? 'text-paper' : 'text-paper/60'}`}>{m.shortName}</span>
        <span className="text-[10.5px] text-paper/35">{count}穴 · {m.limbGroup}</span>
      </span>
    </button>
  );
}
