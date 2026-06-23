import type { HTMLAttributes, ReactNode } from 'react';

interface Props extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  inset?: boolean;
}

export function Panel({ children, inset = false, className = '', ...rest }: Props) {
  return (
    <div
      className={`rounded-3xl border border-white/[0.07] bg-white/[0.03] ${
        inset ? 'p-4 sm:p-5' : 'p-5 sm:p-6'
      } shadow-[0_1px_0_rgba(255,255,255,0.04)_inset] ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
