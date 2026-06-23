import { sound } from '@/lib/sound';

interface Option<T extends string> {
  value: T;
  label: string;
  icon?: React.ReactNode;
}

interface Props<T extends string> {
  options: Option<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
  size?: 'sm' | 'md';
}

export function Segmented<T extends string>({
  options,
  value,
  onChange,
  className = '',
  size = 'md',
}: Props<T>) {
  const h = size === 'sm' ? 'h-9' : 'h-11';
  return (
    <div
      className={`inline-grid gap-1 rounded-2xl bg-white/[0.05] p-1 ring-1 ring-white/10 ${className}`}
      style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
      role="tablist"
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            role="tab"
            aria-selected={active}
            onClick={() => {
              sound.tap();
              onChange(opt.value);
            }}
            className={`press tap-highlight-none ${h} inline-flex items-center justify-center gap-1.5 rounded-xl px-3 text-sm font-medium transition-colors ${
              active
                ? 'bg-paper text-ink-950 shadow-glow'
                : 'text-paper/60 hover:text-paper hover:bg-white/5'
            }`}
          >
            {opt.icon}
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
