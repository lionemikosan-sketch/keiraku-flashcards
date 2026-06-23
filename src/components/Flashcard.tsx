import type { ReactNode } from 'react';

export interface FaceContent {
  /** 左上のバッジ（経絡など） */
  badge?: ReactNode;
  /** 右上の補助（経穴コード・面ラベルなど） */
  corner?: ReactNode;
  /** 中央の主役コンテンツ */
  body: ReactNode;
  /** 下部のヒント文 */
  hint?: string;
}

interface Props {
  accentHex: string;
  flipped: boolean;
  onFlip: () => void;
  front: FaceContent;
  back: FaceContent;
}

function Face({ content, side, accentHex }: { content: FaceContent; side: 'front' | 'back'; accentHex: string }) {
  return (
    <div
      className={`flip-face ${side === 'back' ? 'flip-back' : ''} flex-col overflow-hidden rounded-[28px]`}
      style={{
        background: 'linear-gradient(160deg, #fcfbf8 0%, #f1efe8 60%, #e9e6dd 100%)',
        boxShadow: `inset 0 1px 0 rgba(255,255,255,0.9), inset 0 0 0 1px rgba(0,0,0,0.04), 0 4px 0 ${accentHex}`,
      }}
    >
      {/* 上部の経絡カラーのアクセント帯 */}
      <div
        className="absolute inset-x-0 top-0 h-1.5"
        style={{ background: `linear-gradient(90deg, ${accentHex}, ${accentHex}55)` }}
      />
      <div className="flex items-start justify-between px-6 pt-6 sm:px-8 sm:pt-7">
        <div>{content.badge}</div>
        <div className="text-ink-700/60 text-sm font-medium tracking-wide">{content.corner}</div>
      </div>

      <div className="flex flex-1 items-center justify-center px-6 py-4 sm:px-10">
        {content.body}
      </div>

      <div className="flex h-12 items-center justify-center text-[12.5px] font-medium tracking-wide text-ink-700/40">
        {content.hint}
      </div>
    </div>
  );
}

export function Flashcard({ accentHex, flipped, onFlip, front, back }: Props) {
  return (
    <div className="flip-scene w-full">
      <div
        role="button"
        tabIndex={0}
        aria-label="カードをタップして裏返す"
        onClick={onFlip}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            onFlip();
          }
        }}
        className="tap-highlight-none relative h-[440px] w-full cursor-pointer select-none outline-none sm:h-[500px]"
      >
        {/* 経絡色のソフトグロー */}
        <div
          className="pointer-events-none absolute -inset-3 rounded-[36px] opacity-60 blur-2xl"
          style={{ background: `radial-gradient(60% 60% at 50% 25%, ${accentHex}40, transparent 70%)` }}
        />
        <div className={`flip-card rounded-[28px] shadow-card ${flipped ? 'is-flipped' : ''}`}>
          <Face content={front} side="front" accentHex={accentHex} />
          <Face content={back} side="back" accentHex={accentHex} />
        </div>
      </div>
    </div>
  );
}
