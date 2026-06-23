import { Home, BarChart3, Table2 } from 'lucide-react';
import { useStore, type Route } from '@/store/useStore';
import { SoundToggle } from '@/components/SoundToggle';
import { sound } from '@/lib/sound';

const NAV: { route: Route; label: string; icon: typeof Home }[] = [
  { route: 'home', label: 'ホーム', icon: Home },
  { route: 'progress', label: '進捗', icon: BarChart3 },
  { route: 'reference', label: '要穴表', icon: Table2 },
];

export function TopBar() {
  const route = useStore((s) => s.route);
  const setRoute = useStore((s) => s.setRoute);
  const endSession = useStore((s) => s.endSession);

  const go = (r: Route) => {
    sound.tap();
    endSession();
    setRoute(r);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-white/5 bg-ink-950/70 backdrop-blur-xl">
      <div className="flex h-16 w-full items-center justify-between px-4">
        <button
          onClick={() => go('home')}
          className="tap-highlight-none flex min-w-0 items-center gap-2 outline-none"
        >
          <span
            className="grid h-8 w-8 shrink-0 place-items-center rounded-xl font-display text-base font-semibold text-ink-950"
            style={{ background: 'linear-gradient(135deg, #fb5b78, #f5a524 55%, #1fd29b)' }}
          >
            穴
          </span>
          <span className="flex min-w-0 flex-col items-start leading-none">
            <span className="font-display whitespace-nowrap text-[13.5px] font-semibold tracking-wide text-paper">
              要穴フラッシュカード
            </span>
            <span className="mt-0.5 whitespace-nowrap text-[9px] tracking-[0.16em] text-paper/35">
              KEIRAKU · KEYPOINTS
            </span>
          </span>
        </button>

        <nav className="flex shrink-0 items-center gap-0.5">
          {NAV.map(({ route: r, label, icon: Icon }) => {
            const active = route === r;
            return (
              <button
                key={r}
                onClick={() => go(r)}
                className={`press tap-highlight-none flex items-center gap-1.5 rounded-xl px-2 py-2 text-sm font-medium transition-colors ${
                  active ? 'bg-white/10 text-paper' : 'text-paper/55 hover:bg-white/5 hover:text-paper'
                }`}
              >
                <Icon size={17} />
                <span className="sr-only">{label}</span>
              </button>
            );
          })}
          <span className="mx-0.5 h-5 w-px bg-white/10" />
          <SoundToggle />
        </nav>
      </div>
    </header>
  );
}
