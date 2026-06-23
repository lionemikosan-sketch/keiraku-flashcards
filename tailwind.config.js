/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        // UI はサンセリフ、経穴名など見出しの大きな漢字は明朝で高級感を出す
        sans: [
          'Hiragino Sans',
          'Hiragino Kaku Gothic ProN',
          '"Yu Gothic"',
          'Meiryo',
          'system-ui',
          'sans-serif',
        ],
        serif: [
          '"Hiragino Mincho ProN"',
          '"Yu Mincho"',
          '"YuMincho"',
          '"Noto Serif JP"',
          'serif',
        ],
      },
      colors: {
        ink: {
          950: '#07080c',
          900: '#0b0d14',
          850: '#10131d',
          800: '#161a26',
          700: '#1f2433',
          600: '#2a3040',
        },
        paper: {
          DEFAULT: '#f6f5f1',
          soft: '#eceae3',
          dim: '#cfccc2',
        },
        // 経絡アクセント（黒地に映える宝石色）
        pc: '#fb5b78', // 心包経 — rose
        te: '#f5a524', // 三焦経 — amber
        gb: '#1fd29b', // 胆経 — emerald
        lr: '#a78bfa', // 肝経 — violet
      },
      boxShadow: {
        card: '0 24px 60px -18px rgba(0,0,0,0.75), 0 8px 24px -12px rgba(0,0,0,0.6)',
        glow: '0 0 0 1px rgba(255,255,255,0.04), 0 18px 50px -20px rgba(0,0,0,0.8)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(10px) scale(0.985)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'pop-in': {
          '0%': { opacity: '0', transform: 'scale(0.8)' },
          '70%': { transform: 'scale(1.04)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'ring-fill': {
          '0%': { strokeDashoffset: 'var(--ring-circ)' },
        },
        confetti: {
          '0%': { transform: 'translateY(-10vh) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(110vh) rotate(720deg)', opacity: '0' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.45s cubic-bezier(0.22,1,0.36,1) both',
        'pop-in': 'pop-in 0.4s cubic-bezier(0.34,1.56,0.64,1) both',
        confetti: 'confetti linear forwards',
        shimmer: 'shimmer 2.4s linear infinite',
      },
    },
  },
  plugins: [],
};
