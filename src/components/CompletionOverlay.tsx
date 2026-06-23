import { useMemo } from 'react';
import { RotateCcw, RefreshCw, Home, Sparkles } from 'lucide-react';
import type { Mode, Status } from '@/types';
import { STATUS_COLOR, STATUS_LABEL } from '@/lib/format';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { Button } from '@/components/ui/Button';

interface Props {
  deck: Mode;
  results: Record<string, Status>;
  cardIds: string[];
  source: 'study' | 'review';
  onHome: () => void;
  onRestart: () => void;
  onReviewForgot: (ids: string[]) => void;
}

const CONFETTI_COLORS = ['#fb5b78', '#f5a524', '#1fd29b', '#a78bfa', '#38bdf8', '#fbbf24'];

export function CompletionOverlay({ results, cardIds, source, onHome, onRestart, onReviewForgot }: Props) {
  const answered = Object.keys(results).length;
  const counts = useMemo(() => {
    const c = { forgot: 0, known: 0, perfect: 0 };
    for (const s of Object.values(results)) {
      if (s === 'forgot') c.forgot++;
      else if (s === 'known') c.known++;
      else if (s === 'perfect') c.perfect++;
    }
    return c;
  }, [results]);

  const forgotIds = cardIds.filter((id) => results[id] === 'forgot');
  const denom = answered || cardIds.length || 1;
  const masteredRate = Math.round(((counts.known + counts.perfect) / denom) * 100);

  const headline =
    answered === 0
      ? 'おつかれさま'
      : counts.forgot === 0 && counts.perfect === answered
        ? '完璧！文句なし'
        : counts.forgot === 0
          ? 'ノーミス！'
          : counts.forgot / answered >= 0.5
            ? '弱点が見えた'
            : 'いい調子！';

  const subline =
    counts.forgot > 0
      ? `忘れた ${counts.forgot} 枚を、すぐもう一周して定着させよう。`
      : 'この調子で全経絡を制覇しよう。';

  const good = answered > 0 && counts.forgot / answered < 0.5;
  const pieces = useMemo(
    () =>
      Array.from({ length: good ? 36 : 14 }).map((_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 0.6,
        dur: 1.6 + Math.random() * 1.4,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        size: 6 + Math.random() * 7,
        rot: Math.random() * 360,
      })),
    [good],
  );

  const segments = [
    { value: counts.perfect / denom, color: STATUS_COLOR.perfect },
    { value: counts.known / denom, color: STATUS_COLOR.known },
    { value: counts.forgot / denom, color: STATUS_COLOR.forgot },
  ];

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-ink-950/80 px-4 backdrop-blur-md">
      {/* 紙吹雪 */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {pieces.map((p, i) => (
          <span
            key={i}
            className="animate-confetti absolute top-0 rounded-[2px]"
            style={{
              left: `${p.left}%`,
              width: p.size,
              height: p.size * 1.4,
              backgroundColor: p.color,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.dur}s`,
              transform: `rotate(${p.rot}deg)`,
            }}
          />
        ))}
      </div>

      <div className="animate-pop-in relative w-full max-w-sm rounded-3xl border border-white/10 bg-ink-900/95 p-7 text-center shadow-card">
        <div className="mx-auto mb-5 grid place-items-center">
          <ProgressRing segments={segments} size={150} stroke={13}>
            <div className="text-center">
              <Sparkles size={20} className="mx-auto text-te" />
              <div className="font-display mt-1 text-3xl font-semibold text-paper">{masteredRate}%</div>
              <div className="text-[10px] tracking-widest text-paper/40">習得</div>
            </div>
          </ProgressRing>
        </div>

        <h2 className="font-display text-2xl font-semibold text-paper">{headline}</h2>
        <p className="mx-auto mt-2 max-w-[18rem] text-[13.5px] leading-relaxed text-paper/55">{subline}</p>

        <div className="mt-5 grid grid-cols-3 gap-2">
          <StatPill label={STATUS_LABEL.perfect} n={counts.perfect} color={STATUS_COLOR.perfect} />
          <StatPill label={STATUS_LABEL.known} n={counts.known} color={STATUS_COLOR.known} />
          <StatPill label={STATUS_LABEL.forgot} n={counts.forgot} color={STATUS_COLOR.forgot} />
        </div>

        <div className="mt-6 space-y-2.5">
          {forgotIds.length > 0 && (
            <Button variant="primary" size="lg" className="w-full" onClick={() => onReviewForgot(forgotIds)}>
              <RotateCcw size={18} />
              忘れた {forgotIds.length} 枚をもう一周
            </Button>
          )}
          <div className="flex gap-2.5">
            <Button variant="outline" size="md" className="flex-1" onClick={onRestart}>
              <RefreshCw size={16} />
              {source === 'review' ? 'もう一度' : '最初から'}
            </Button>
            <Button variant="outline" size="md" className="flex-1" onClick={onHome}>
              <Home size={16} />
              ホームへ
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatPill({ label, n, color }: { label: string; n: number; color: string }) {
  return (
    <div className="rounded-2xl bg-white/[0.04] py-3 ring-1 ring-white/5">
      <div className="font-display text-2xl font-semibold" style={{ color }}>
        {n}
      </div>
      <div className="mt-0.5 text-[11px] text-paper/50">{label}</div>
    </div>
  );
}
