import type { MeridianId } from '@/types';
import { MERIDIANS } from '@/data/meridians';
import { MERIDIAN_HEX } from '@/lib/format';

interface Props {
  id: MeridianId;
  /** full = 正式名称, short = 略称, tag = 1〜2文字 */
  variant?: 'full' | 'short' | 'tag';
  showCode?: string;
  size?: 'sm' | 'md';
  className?: string;
}

export function MeridianBadge({ id, variant = 'short', showCode, size = 'md', className = '' }: Props) {
  const m = MERIDIANS[id];
  const hex = MERIDIAN_HEX[id];
  const text = variant === 'full' ? m.fullName : variant === 'tag' ? m.tag : m.shortName;
  const pad = size === 'sm' ? 'h-6 px-2.5 text-[11px]' : 'h-7 px-3 text-xs';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-medium tracking-wide ${pad} ${className}`}
      style={{
        color: hex,
        backgroundColor: `${hex}1f`,
        boxShadow: `inset 0 0 0 1px ${hex}40`,
      }}
    >
      <span
        className="inline-block h-1.5 w-1.5 rounded-full"
        style={{ backgroundColor: hex, boxShadow: `0 0 8px ${hex}` }}
      />
      {text}
      {showCode && <span className="opacity-70">· {showCode}</span>}
    </span>
  );
}
