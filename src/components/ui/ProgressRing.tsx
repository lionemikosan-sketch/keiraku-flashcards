import type { ReactNode } from 'react';

interface Segment {
  value: number; // 0..1 の割合
  color: string;
}

interface Props {
  /** 単色リングの進捗（0–100）。segments を渡す場合は無視 */
  value?: number;
  /** 複数色の積み上げリング（合計 1 以下） */
  segments?: Segment[];
  size?: number;
  stroke?: number;
  color?: string;
  trackColor?: string;
  children?: ReactNode;
  className?: string;
}

export function ProgressRing({
  value = 0,
  segments,
  size = 132,
  stroke = 12,
  color = '#f6f5f1',
  trackColor = 'rgba(255,255,255,0.08)',
  children,
  className = '',
}: Props) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const center = size / 2;

  let offsetAccum = 0;

  return (
    <div className={`relative inline-grid place-items-center ${className}`} style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={center} cy={center} r={r} fill="none" stroke={trackColor} strokeWidth={stroke} />
        {segments ? (
          segments.map((seg, i) => {
            const len = Math.max(0, Math.min(1, seg.value)) * circ;
            const dash = `${len} ${circ - len}`;
            const dashOffset = -offsetAccum;
            offsetAccum += len;
            return (
              <circle
                key={i}
                cx={center}
                cy={center}
                r={r}
                fill="none"
                stroke={seg.color}
                strokeWidth={stroke}
                strokeDasharray={dash}
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
                style={{ transition: 'stroke-dasharray 0.7s cubic-bezier(0.22,1,0.36,1)' }}
              />
            );
          })
        ) : (
          <circle
            cx={center}
            cy={center}
            r={r}
            fill="none"
            stroke={color}
            strokeWidth={stroke}
            strokeDasharray={`${(value / 100) * circ} ${circ}`}
            strokeLinecap="round"
            style={{ transition: 'stroke-dasharray 0.8s cubic-bezier(0.22,1,0.36,1)' }}
          />
        )}
      </svg>
      <div className="absolute inset-0 grid place-items-center">{children}</div>
    </div>
  );
}
