import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { sound } from '@/lib/sound';

type Variant = 'primary' | 'ghost' | 'outline' | 'subtle';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

const base =
  'press tap-highlight-none inline-flex items-center justify-center gap-2 rounded-2xl font-medium ' +
  'disabled:opacity-40 disabled:pointer-events-none select-none focus:outline-none ' +
  'focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950';

const variants: Record<Variant, string> = {
  primary:
    'bg-paper text-ink-950 shadow-glow hover:bg-white active:bg-paper-soft font-semibold',
  ghost: 'text-paper/80 hover:text-paper hover:bg-white/5',
  outline:
    'border border-white/15 text-paper/90 hover:border-white/30 hover:bg-white/5 bg-white/[0.02]',
  subtle: 'bg-white/[0.06] text-paper/90 hover:bg-white/10 border border-white/5',
};

const sizes: Record<Size, string> = {
  sm: 'h-9 px-3.5 text-sm',
  md: 'h-11 px-5 text-[15px]',
  lg: 'h-14 px-7 text-base',
};

export function Button({
  variant = 'subtle',
  size = 'md',
  className = '',
  children,
  onClick,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      onClick={(e) => {
        sound.tap();
        onClick?.(e);
      }}
      {...rest}
    >
      {children}
    </button>
  );
}
