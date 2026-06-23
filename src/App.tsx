import { useStore } from '@/store/useStore';
import { TopBar } from '@/components/TopBar';
import { HomeScreen } from '@/screens/HomeScreen';
import { StudyScreen } from '@/screens/StudyScreen';
import { ProgressScreen } from '@/screens/ProgressScreen';
import { ReferenceScreen } from '@/screens/ReferenceScreen';

export default function App() {
  const route = useStore((s) => s.route);

  return (
    <div className="app-bg min-h-screen">
      {/* スマホ縦画面サイズに固定。PCでは中央に寄せ、左右にフレームを見せる */}
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[440px] flex-col sm:border-x sm:border-white/[0.06]">
        {/* 学習中はトップバーを隠して没入感を出す */}
        {route !== 'study' && <TopBar />}
        <main className="flex-1">
          {route === 'home' && <HomeScreen />}
          {route === 'study' && <StudyScreen />}
          {route === 'progress' && <ProgressScreen />}
          {route === 'reference' && <ReferenceScreen />}
        </main>
      </div>
    </div>
  );
}
