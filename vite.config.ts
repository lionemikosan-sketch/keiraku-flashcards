import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

// GitHub Pages のプロジェクトサイトとして配信する場合、本番ビルドだけ
// base をサブパスにする（開発サーバーはルートのまま）。リポジトリ名に合わせて変更可。
const BASE = '/keiraku-flashcards/';

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  base: command === 'build' ? BASE : '/',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5174,
    strictPort: true,
  },
  plugins: [react()],
}));
