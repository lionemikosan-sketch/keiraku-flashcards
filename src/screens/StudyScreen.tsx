import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCw, Home } from 'lucide-react';
import { useStore } from '@/store/useStore';
import type { Mode, Status } from '@/types';
import { POINT_BY_ID, MERIDIANS } from '@/data/meridians';
import { ATTRIBUTE_BY_ID, CATEGORY_ACCENT } from '@/data/attributeGroups';
import { MERIDIAN_HEX } from '@/lib/format';
import { Flashcard, type FaceContent } from '@/components/Flashcard';
import { MeridianBadge } from '@/components/ui/MeridianBadge';
import { StatusButtons } from '@/components/StatusButtons';
import { CompletionOverlay } from '@/components/CompletionOverlay';
import { SoundToggle } from '@/components/SoundToggle';
import { sound } from '@/lib/sound';

export function StudyScreen() {
  const session = useStore((s) => s.session);
  const recordStatus = useStore((s) => s.recordStatus);
  const getProgress = useStore((s) => s.getProgress);
  const setRoute = useStore((s) => s.setRoute);
  const endSession = useStore((s) => s.endSession);
  const startSession = useStore((s) => s.startSession);

  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [results, setResults] = useState<Record<string, Status>>({});
  const [finished, setFinished] = useState(false);

  // セッションが変わったらリセット
  const sessionKey = session ? `${session.deck}:${session.source}:${session.cardIds.join(',')}` : '';
  useEffect(() => {
    setIndex(0);
    setFlipped(false);
    setResults({});
    setFinished(false);
  }, [sessionKey]);

  const deck: Mode = session?.deck ?? 'A';
  const cardIds = session?.cardIds ?? [];
  const total = cardIds.length;
  const currentId = cardIds[index];

  const goHome = useCallback(() => {
    endSession();
    setRoute('home');
  }, [endSession, setRoute]);

  const flip = useCallback(() => {
    sound.flip();
    setFlipped((f) => !f);
  }, []);

  const next = useCallback(() => {
    if (index >= total - 1) setFinished(true);
    else {
      setFlipped(false);
      setIndex(index + 1);
    }
  }, [index, total]);

  const prev = useCallback(() => {
    setFlipped(false);
    setIndex(Math.max(0, index - 1));
  }, [index]);

  const handleStatus = useCallback(
    (status: Status) => {
      if (!currentId) return;
      sound.status();
      recordStatus(deck, currentId, status);
      setResults((r) => ({ ...r, [currentId]: status }));
      // 余韻を見せてから次へ
      window.setTimeout(() => {
        if (index >= total - 1) setFinished(true);
        else {
          setFlipped(false);
          setIndex(index + 1);
        }
      }, 220);
    },
    [currentId, deck, recordStatus, index, total],
  );

  // セッション完了のミニ達成音
  useEffect(() => {
    if (finished) sound.success();
  }, [finished]);

  // キーボードショートカット
  useEffect(() => {
    if (finished) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === ' ') {
        e.preventDefault();
        flip();
      } else if (e.key === 'ArrowRight') next();
      else if (e.key === 'ArrowLeft') prev();
      else if (e.key === '1') handleStatus('forgot');
      else if (e.key === '2') handleStatus('known');
      else if (e.key === '3') handleStatus('perfect');
      else if (e.key === 'Escape') goHome();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [finished, flip, next, prev, handleStatus, goHome]);

  const faces = useMemo(() => (currentId ? buildFaces(deck, currentId) : null), [deck, currentId]);

  if (!session || total === 0) {
    return (
      <div className="mx-auto max-w-md px-6 py-24 text-center">
        <p className="text-paper/60">カードがありません。</p>
        <button onClick={goHome} className="mt-4 text-paper underline-offset-4 hover:underline">
          ホームに戻る
        </button>
      </div>
    );
  }

  const currentStatus = currentId ? getProgress(deck, currentId).status : 'new';
  const accentHex = faces?.accentHex ?? '#f6f5f1';
  const progressPct = ((index + (finished ? 1 : 0)) / total) * 100;

  return (
    <div className="relative mx-auto flex min-h-screen w-full flex-col px-4 pb-10 pt-5">
      {/* セッションヘッダー */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-sm">
          <button
            onClick={goHome}
            className="press flex items-center gap-1.5 rounded-lg px-2 py-1 text-paper/55 hover:text-paper"
          >
            <Home size={15} /> 終了
          </button>
          <div className="flex items-center gap-2 text-paper/55">
            {session.source === 'review' && (
              <span className="rounded-full bg-pc/15 px-2.5 py-0.5 text-[11px] font-semibold text-pc ring-1 ring-pc/30">
                復習モード
              </span>
            )}
            <span className="font-display tabular-nums text-paper/80">
              <span className="text-lg font-semibold text-paper">{Math.min(index + 1, total)}</span>
              <span className="mx-1 text-paper/30">/</span>
              {total}
            </span>
            <SoundToggle />
          </div>
        </div>
        <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/8">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${progressPct}%`,
              background: `linear-gradient(90deg, ${accentHex}, ${accentHex}aa)`,
            }}
          />
        </div>
      </div>

      {/* カード */}
      {faces && (
        <div className="flex flex-1 flex-col justify-center">
          <Flashcard
            accentHex={accentHex}
            flipped={flipped}
            onFlip={flip}
            front={faces.front}
            back={faces.back}
          />
        </div>
      )}

      {/* 操作部 */}
      <div className="mt-6 space-y-3">
        <StatusButtons current={currentStatus} onSet={handleStatus} />
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => {
              sound.tap();
              prev();
            }}
            disabled={index === 0}
            className="press tap-highlight-none flex h-12 flex-1 items-center justify-center gap-1.5 rounded-2xl border border-white/12 bg-white/[0.03] text-sm font-medium text-paper/80 transition-colors hover:bg-white/[0.07] disabled:opacity-30"
          >
            <ChevronLeft size={18} /> 前へ
          </button>
          <button
            onClick={flip}
            className="press tap-highlight-none flex h-12 flex-1 items-center justify-center gap-1.5 rounded-2xl border border-white/12 bg-white/[0.06] text-sm font-medium text-paper transition-colors hover:bg-white/10"
          >
            <RotateCw size={16} /> めくる
          </button>
          <button
            onClick={() => {
              sound.tap();
              next();
            }}
            className="press tap-highlight-none flex h-12 flex-1 items-center justify-center gap-1.5 rounded-2xl border border-white/12 bg-white/[0.03] text-sm font-medium text-paper/80 transition-colors hover:bg-white/[0.07]"
          >
            次へ <ChevronRight size={18} />
          </button>
        </div>
        <p className="hidden text-center text-[11.5px] text-paper/30 sm:block">
          Space めくる · ← → 移動 · 1/2/3 で記録
        </p>
      </div>

      {finished && (
        <CompletionOverlay
          deck={deck}
          results={results}
          cardIds={cardIds}
          source={session.source}
          onHome={goHome}
          onRestart={() => {
            setIndex(0);
            setFlipped(false);
            setResults({});
            setFinished(false);
          }}
          onReviewForgot={(ids) =>
            startSession({ deck, cardIds: ids, source: 'review' })
          }
        />
      )}
    </div>
  );
}

// ───────────────────────────────────────────────────────────────────────────
// カードの表裏を組み立てる
// ───────────────────────────────────────────────────────────────────────────
function buildFaces(deck: Mode, id: string): { front: FaceContent; back: FaceContent; accentHex: string } {
  if (deck === 'A') {
    const card = POINT_BY_ID[id];
    const hex = MERIDIAN_HEX[card.meridianId];
    const m = MERIDIANS[card.meridianId];
    return {
      accentHex: hex,
      front: {
        badge: <MeridianBadge id={card.meridianId} variant="short" size="sm" />,
        corner: card.code,
        body: (
          <div className="text-center">
            <div className="font-display text-[68px] font-semibold leading-none text-ink-900 sm:text-[84px]">
              {card.pointName}
            </div>
            <div className="mt-4 text-base tracking-[0.2em] text-ink-700/55">{card.pointReading}</div>
          </div>
        ),
        hint: 'タップで要穴を表示',
      },
      back: {
        badge: <MeridianBadge id={card.meridianId} variant="short" size="sm" />,
        corner: card.code,
        body: (
          <div className="text-center">
            <div className="font-display text-2xl font-semibold text-ink-900/80">{card.pointName}</div>
            <div className="mt-1 text-xs tracking-widest text-ink-700/40">{card.pointReading}</div>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              {card.keyAttributes.map((a) => (
                <span
                  key={a.label}
                  className="font-display rounded-2xl px-4 py-2.5 text-lg font-semibold sm:text-xl"
                  style={{ backgroundColor: `${hex}1c`, color: '#1b1f2b', boxShadow: `inset 0 0 0 1.5px ${hex}` }}
                >
                  {a.label}
                </span>
              ))}
            </div>
            <div className="mt-5 text-[11px] tracking-wide text-ink-700/40">{m.fullName} · {m.element}</div>
          </div>
        ),
        hint: '記録して次へ（1 / 2 / 3）',
      },
    };
  }

  // deck B（要穴 → 経穴）
  const card = ATTRIBUTE_BY_ID[id];
  const hex = CATEGORY_ACCENT[card.category];
  return {
    accentHex: hex,
    front: {
      badge: (
        <span className="rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide" style={{ color: hex, backgroundColor: `${hex}24` }}>
          要穴
        </span>
      ),
      corner: `該当 ${card.answers.length}穴`,
      body: (
        <div className="text-center">
          <div className="font-display text-[60px] font-semibold leading-none text-ink-900 sm:text-[76px]">
            {card.title}
          </div>
          <div className="mt-4 text-sm tracking-wide text-ink-700/55">{card.subtitle}</div>
        </div>
      ),
      hint: 'タップで該当する経穴を表示',
    },
    back: {
      badge: (
        <span className="rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide" style={{ color: hex, backgroundColor: `${hex}24` }}>
          {card.title}
        </span>
      ),
      corner: `${card.answers.length}穴`,
      body: (
        <div className="w-full">
          <div className="grid grid-cols-1 gap-2">
            {card.answers.map((a) => {
              const ah = MERIDIAN_HEX[a.meridianId];
              return (
                <div
                  key={a.code}
                  className="flex items-center gap-2.5 rounded-xl bg-black/[0.035] px-3 py-2 text-left"
                  style={{ boxShadow: `inset 2px 0 0 ${ah}` }}
                >
                  <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: ah }} />
                  <span className="font-display text-lg font-semibold text-ink-900">{a.pointName}</span>
                  <span className="text-[11px] text-ink-700/45">{a.code}</span>
                  {a.detail && (
                    <span className="ml-auto rounded-md px-1.5 py-0.5 text-[11px] font-semibold" style={{ color: ah, backgroundColor: `${ah}1f` }}>
                      {a.detail}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ),
      hint: '記録して次へ（1 / 2 / 3）',
    },
  };
}
