import { useStore } from '@/store/useStore';

// ───────────────────────────────────────────────────────────────────────────
// タップ音（Web Audio で合成 — 音源ファイル不要・完全オフライン）
// ユーザー操作（タップ）の中でのみ鳴るので autoplay 制限に抵触しない。
// ───────────────────────────────────────────────────────────────────────────

let ctx: AudioContext | null = null;

function audioCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  if (!ctx) ctx = new AC();
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

interface ToneOpts {
  f0: number;
  f1?: number;
  dur: number;
  type?: OscillatorType;
  gain?: number;
  delay?: number;
}

function tone({ f0, f1 = f0, dur, type = 'triangle', gain = 0.05, delay = 0 }: ToneOpts) {
  const c = audioCtx();
  if (!c) return;
  const t = c.currentTime + delay;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(f0, t);
  if (f1 !== f0) osc.frequency.exponentialRampToValueAtTime(f1, t + dur);
  // クリック感のある短いエンベロープ
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.006);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(c.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

function on(): boolean {
  return useStore.getState().soundEnabled;
}

export const sound = {
  /** 汎用の軽いタップ音（ボタン等） */
  tap() {
    if (!on()) return;
    tone({ f0: 660, f1: 520, dur: 0.06, type: 'triangle', gain: 0.04 });
  },
  /** カードをめくる音（上がるブリップ） */
  flip() {
    if (!on()) return;
    tone({ f0: 360, f1: 680, dur: 0.13, type: 'sine', gain: 0.05 });
  },
  /** 状態を記録したときの確定音 */
  status() {
    if (!on()) return;
    tone({ f0: 540, f1: 800, dur: 0.1, type: 'triangle', gain: 0.05 });
  },
  /** セッション完了のミニ達成音（C–E–G のアルペジオ） */
  success() {
    if (!on()) return;
    tone({ f0: 523.25, dur: 0.12, gain: 0.05 });
    tone({ f0: 659.25, dur: 0.14, gain: 0.05, delay: 0.1 });
    tone({ f0: 783.99, dur: 0.22, gain: 0.055, delay: 0.2 });
  },
  /** トグルON時の確認音 */
  blipOn() {
    tone({ f0: 700, f1: 900, dur: 0.09, type: 'triangle', gain: 0.05 });
  },
};
