import { RotateCcw, Check, Sparkles } from 'lucide-react';
import type { Status } from '@/types';

interface Props {
  current: Status;
  onSet: (status: Status) => void;
  className?: string;
}

const ITEMS: {
  status: Exclude<Status, 'new'>;
  label: string;
  key: string;
  icon: typeof Check;
  hex: string;
}[] = [
  { status: 'forgot', label: '忘れた', key: '1', icon: RotateCcw, hex: '#fb5b78' },
  { status: 'known', label: '覚えた', key: '2', icon: Check, hex: '#38bdf8' },
  { status: 'perfect', label: '完璧', key: '3', icon: Sparkles, hex: '#fbbf24' },
];

export function StatusButtons({ current, onSet, className = '' }: Props) {
  return (
    <div className={`grid grid-cols-3 gap-2.5 ${className}`}>
      {ITEMS.map(({ status, label, key, icon: Icon, hex }) => {
        const active = current === status;
        return (
          <button
            key={status}
            onClick={() => onSet(status)}
            aria-pressed={active}
            className="press tap-highlight-none group relative flex h-[58px] flex-col items-center justify-center gap-1 rounded-2xl border text-sm font-semibold transition-all"
            style={{
              borderColor: active ? hex : 'rgba(255,255,255,0.12)',
              backgroundColor: active ? `${hex}26` : 'rgba(255,255,255,0.03)',
              color: active ? hex : 'rgba(246,245,241,0.85)',
              boxShadow: active ? `0 0 24px -6px ${hex}80, inset 0 0 0 1px ${hex}55` : 'none',
            }}
          >
            <Icon size={18} strokeWidth={2.4} style={{ color: hex }} />
            <span>{label}</span>
            <kbd className="absolute right-2 top-1.5 text-[10px] font-normal text-paper/25 group-hover:text-paper/45">
              {key}
            </kbd>
          </button>
        );
      })}
    </div>
  );
}
