import { Volume2, VolumeX } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { sound } from '@/lib/sound';

export function SoundToggle({ className = '' }: { className?: string }) {
  const soundEnabled = useStore((s) => s.soundEnabled);
  const toggleSound = useStore((s) => s.toggleSound);

  return (
    <button
      onClick={() => {
        const willEnable = !soundEnabled;
        toggleSound();
        if (willEnable) sound.blipOn(); // ONにした瞬間に確認音
      }}
      aria-pressed={soundEnabled}
      aria-label={soundEnabled ? 'タップ音をオフ' : 'タップ音をオン'}
      title={soundEnabled ? 'タップ音: オン' : 'タップ音: オフ'}
      className={`press tap-highlight-none grid h-9 w-9 place-items-center rounded-xl transition-colors ${
        soundEnabled ? 'text-paper/80 hover:bg-white/5' : 'text-paper/35 hover:bg-white/5'
      } ${className}`}
    >
      {soundEnabled ? <Volume2 size={17} /> : <VolumeX size={17} />}
    </button>
  );
}
