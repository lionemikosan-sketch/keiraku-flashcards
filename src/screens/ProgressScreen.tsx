import { useState } from 'react';
import { Flame, CalendarCheck2, Trophy, Trash2, ChevronRight, Target } from 'lucide-react';
import { useStore } from '@/store/useStore';
import type { Mode, MeridianId, Status } from '@/types';
import { MERIDIANS, MERIDIAN_ORDER, POINT_BY_ID } from '@/data/meridians';
import { ATTRIBUTE_BY_ID } from '@/data/attributeGroups';
import { MERIDIAN_HEX, STATUS_COLOR, STATUS_LABEL } from '@/lib/format';
import { allCardIds } from '@/lib/session';
import { sound } from '@/lib/sound';
import { summarize, perMeridianSummary, todayCount, computeStreak, weakRanking, recentDays } from '@/lib/stats';
import { Panel } from '@/components/ui/Panel';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { Segmented } from '@/components/ui/Segmented';

const STATUS_FILTERS: Status[] = ['forgot', 'known', 'perfect', 'new'];

export function ProgressScreen() {
  const { progress, studyLog, mode } = useStore();
  const { startSession, resetAll, resetDeck } = useStore();
  const [viewDeck, setViewDeck] = useState<Mode>(mode);

  const deckProgress = progress[viewDeck];
  const ids = allCardIds(viewDeck);
  const summary = summarize(deckProgress, ids);
  const perMeridian = perMeridianSummary(progress.A);
  const today = todayCount(studyLog);
  const streak = computeStreak(studyLog);
  const weak = weakRanking(deckProgress, ids, 6);
  const week = recentDays(studyLog, 7);
  const weekMax = Math.max(1, ...week.map((d) => d.count));

  const segments = summary.total
    ? [
        { value: summary.perfect / summary.total, color: STATUS_COLOR.perfect },
        { value: summary.known / summary.total, color: STATUS_COLOR.known },
        { value: summary.forgot / summary.total, color: STATUS_COLOR.forgot },
      ]
    : [];

  const studyByStatus = (status: Status) => {
    const filtered = ids.filter((id) => (deckProgress[id]?.status ?? 'new') === status);
    if (filtered.length) {
      sound.tap();
      startSession({ deck: viewDeck, cardIds: filtered, source: status === 'forgot' ? 'review' : 'study' });
    }
  };

  const cardName = (id: string) => {
    if (viewDeck === 'A') {
      const c = POINT_BY_ID[id];
      return { name: c.pointName, sub: c.code, hex: MERIDIAN_HEX[c.meridianId] };
    }
    const c = ATTRIBUTE_BY_ID[id];
    return { name: c.title, sub: `${c.answers.length}穴`, hex: '#f5a524' };
  };

  return (
    <div className="mx-auto max-w-4xl px-4 pb-24 pt-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold text-paper">学習状況</h1>
          <p className="mt-1 text-sm text-paper/45">記録は自動でこの端末に保存されます。</p>
        </div>
        <Segmented<Mode>
          value={viewDeck}
          onChange={setViewDeck}
          size="sm"
          options={[
            { value: 'A', label: '経穴デッキ' },
            { value: 'B', label: '要穴デッキ' },
          ]}
        />
      </div>

      {/* サマリー */}
      <div className="mt-6 grid gap-5">
        <Panel className="flex items-center justify-center">
          <ProgressRing segments={segments} size={172} stroke={15}>
            <div className="text-center">
              <div className="font-display text-5xl font-semibold leading-none text-paper">
                {summary.rate}
                <span className="text-xl text-paper/40">%</span>
              </div>
              <div className="mt-1.5 text-[11px] tracking-[0.2em] text-paper/40">達成率</div>
              <div className="mt-1 text-xs text-paper/45">
                {summary.studied} / {summary.total} 枚
              </div>
            </div>
          </ProgressRing>
        </Panel>

        <div className="grid grid-cols-2 gap-3">
          <StatCard label="総カード" n={summary.total} color="#f6f5f1" />
          <StatCard label="学習済み" n={summary.studied} color="#f6f5f1" />
          <StatCard label={STATUS_LABEL.perfect} n={summary.perfect} color={STATUS_COLOR.perfect} />
          <StatCard label={STATUS_LABEL.known} n={summary.known} color={STATUS_COLOR.known} />
          <StatCard label={STATUS_LABEL.forgot} n={summary.forgot} color={STATUS_COLOR.forgot} />
          <StatCard label={STATUS_LABEL.new} n={summary.new} color={STATUS_COLOR.new} />
        </div>
      </div>

      {/* 連続・今日・7日グラフ */}
      <Panel className="mt-5">
        <div className="flex flex-wrap items-center gap-6">
          <Metric icon={<Flame size={18} className="text-te" />} value={`${streak}`} unit="日連続" />
          <Metric icon={<CalendarCheck2 size={18} className="text-gb" />} value={`${today}`} unit="枚 今日" />
          <div className="ml-auto flex items-end gap-1.5">
            {week.map((d) => (
              <div key={d.key} className="flex flex-col items-center gap-1">
                <div className="flex h-16 w-5 items-end overflow-hidden rounded-md bg-white/5">
                  <div
                    className="w-full rounded-md bg-gradient-to-t from-gb/60 to-gb transition-all"
                    style={{ height: `${(d.count / weekMax) * 100}%` }}
                  />
                </div>
                <span className="text-[9px] text-paper/30">{d.key.slice(8)}</span>
              </div>
            ))}
          </div>
        </div>
      </Panel>

      {/* 経絡別 / 状態抽出 */}
      <div className="mt-5 grid gap-5">
        {viewDeck === 'A' && (
          <Panel>
            <SectionTitle icon={<Target size={15} />} text="経絡別の達成率" />
            <div className="mt-4 space-y-4">
              {MERIDIAN_ORDER.map((id) => (
                <MeridianRow key={id} id={id} summary={perMeridian[id]} />
              ))}
            </div>
          </Panel>
        )}

        <Panel>
          <SectionTitle icon={<Trophy size={15} className="text-te" />} text="苦手カードランキング" />
          {weak.length === 0 ? (
            <p className="mt-4 text-sm text-paper/40">まだ「忘れた」がありません。まずは一周してみよう。</p>
          ) : (
            <ol className="mt-4 space-y-2">
              {weak.map((e, i) => {
                const c = cardName(e.id);
                return (
                  <li key={e.id} className="flex items-center gap-3 rounded-xl bg-white/[0.03] px-3 py-2.5">
                    <span className="font-display w-5 text-center text-sm font-semibold text-paper/40">{i + 1}</span>
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: c.hex }} />
                    <span className="font-display text-lg font-semibold text-paper">{c.name}</span>
                    <span className="text-[11px] text-paper/40">{c.sub}</span>
                    <span className="ml-auto flex items-center gap-1.5 text-xs">
                      <span className="rounded-md bg-pc/15 px-2 py-0.5 font-semibold text-pc">忘 {e.forgotCount}</span>
                      <span className="text-paper/45">{STATUS_LABEL[e.status]}</span>
                    </span>
                  </li>
                );
              })}
            </ol>
          )}
        </Panel>
      </div>

      {/* 状態ごとに一括抽出 */}
      <Panel className="mt-5">
        <SectionTitle icon={<ChevronRight size={15} />} text="状態ごとに抽出して学習" />
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          {STATUS_FILTERS.map((s) => {
            const n = ids.filter((id) => (deckProgress[id]?.status ?? 'new') === s).length;
            return (
              <button
                key={s}
                onClick={() => studyByStatus(s)}
                disabled={n === 0}
                className="press tap-highlight-none flex flex-col items-start gap-1 rounded-2xl border px-4 py-3 text-left transition-all disabled:opacity-30"
                style={{ borderColor: `${STATUS_COLOR[s]}40`, backgroundColor: `${STATUS_COLOR[s]}12` }}
              >
                <span className="flex items-center gap-2 text-sm font-semibold" style={{ color: STATUS_COLOR[s] }}>
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: STATUS_COLOR[s] }} />
                  {STATUS_LABEL[s]}
                </span>
                <span className="font-display text-2xl font-semibold text-paper">{n}<span className="text-sm text-paper/40">枚</span></span>
              </button>
            );
          })}
        </div>
      </Panel>

      {/* リセット */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={() => {
            if (confirm(`${viewDeck === 'A' ? '経穴' : '要穴'}デッキの記録をリセットしますか？`)) resetDeck(viewDeck);
          }}
          className="press flex items-center gap-1.5 rounded-xl border border-white/10 px-4 py-2 text-sm text-paper/55 hover:text-paper"
        >
          <Trash2 size={14} /> このデッキをリセット
        </button>
        <button
          onClick={() => {
            if (confirm('すべての学習記録（両デッキ＋学習履歴）を消去します。よろしいですか？')) resetAll();
          }}
          className="press flex items-center gap-1.5 rounded-xl border border-pc/25 px-4 py-2 text-sm text-pc/80 hover:bg-pc/10 hover:text-pc"
        >
          <Trash2 size={14} /> 全カードリセット
        </button>
      </div>
    </div>
  );
}

function StatCard({ label, n, color }: { label: string; n: number; color: string }) {
  return (
    <Panel inset className="flex flex-col justify-between">
      <span className="text-[12px] text-paper/45">{label}</span>
      <span className="font-display mt-2 text-3xl font-semibold" style={{ color }}>
        {n}
      </span>
    </Panel>
  );
}

function Metric({ icon, value, unit }: { icon: React.ReactNode; value: string; unit: string }) {
  return (
    <div className="flex items-center gap-2.5">
      {icon}
      <div className="flex items-baseline gap-1">
        <span className="font-display text-2xl font-semibold text-paper">{value}</span>
        <span className="text-xs text-paper/45">{unit}</span>
      </div>
    </div>
  );
}

function SectionTitle({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.12em] text-paper/55">
      {icon}
      {text}
    </div>
  );
}

function MeridianRow({ id, summary }: { id: MeridianId; summary: ReturnType<typeof summarize> }) {
  const m = MERIDIANS[id];
  const hex = MERIDIAN_HEX[id];
  const seg = (n: number) => (summary.total ? (n / summary.total) * 100 : 0);
  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: hex }} />
          <span className="font-medium text-paper/85">{m.shortName}</span>
          <span className="text-[11px] text-paper/35">{m.limbGroup}</span>
        </span>
        <span className="font-display font-semibold" style={{ color: hex }}>
          {summary.rate}%
        </span>
      </div>
      <div className="mt-1.5 flex h-2.5 overflow-hidden rounded-full bg-white/6">
        <span style={{ width: `${seg(summary.perfect)}%`, backgroundColor: STATUS_COLOR.perfect }} />
        <span style={{ width: `${seg(summary.known)}%`, backgroundColor: STATUS_COLOR.known }} />
        <span style={{ width: `${seg(summary.forgot)}%`, backgroundColor: STATUS_COLOR.forgot }} />
      </div>
    </div>
  );
}
