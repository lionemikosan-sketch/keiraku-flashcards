# 要穴フラッシュカード

経絡経穴の試験対策用フラッシュカードアプリ。**四肢末端（肘・膝から先）の要穴**を、楽しく・繰り返し・効率よく覚えるための学習体験。

対象経絡（全31穴）:

- 手の厥陰心包経（上肢）
- 手の少陽三焦経（上肢）
- 足の少陽胆経（下肢）
- 足の厥陰肝経（下肢）

## 特長

- **2つの出題モード**
  - モードA: 経穴 → 要穴（例: 大陵 → 兪土穴・原穴）
  - モードB: 要穴 → 経穴（例: 原穴 → 大陵・陽池・丘墟・太衝 を一覧で）。五兪穴は五行も表示し、陰経=木 / 陽経=金 のパターンが身につく。
- **3段階の習得記録**（忘れた / 覚えた / 完璧）— 端末にローカル保存（localStorage）
- **忘れたものだけ復習** する専用導線
- **経絡フィルター**（個別・複数・全部）と **順番 / ランダム** 切替
- **学習状況の可視化**: 達成率リング、経絡別の達成率、連続学習日数・今日の枚数・7日グラフ、苦手カードランキング、状態ごとの一括抽出
- **要穴表**: 経絡 × 要穴のマトリクス（記憶の地図）
- 黒ベースの没入感あるダークUI、明朝体の経穴名、3Dフリップアニメーション、セッション完了演出

## 技術スタック

Vite + React 18 + TypeScript + Tailwind CSS v3 + Zustand（persist → localStorage）+ lucide-react。ビルド不要の外部依存・バックエンドなし、完全オフライン動作。

## 起動

このMacにはシステムNodeが無いため、ローカルの Node 24 を使う:

```bash
~/.local/bin/npm install   # 初回のみ
~/.local/bin/npm run dev    # http://localhost:5174
```

ビルド: `~/.local/bin/npm run build`（出力は `dist/`）。型チェック: `~/.local/bin/npm run typecheck`。

## データの追加・編集

出題データの「正」は [`src/data/meridians.ts`](src/data/meridians.ts) の `POINT_CARDS` 配列のみ。
経穴を1つ追加するには、この配列にオブジェクトを1件足すだけ:

```ts
{
  id: 'PC3', code: 'PC3', meridianId: 'PC', limbGroup: '上肢',
  pointName: '曲沢', pointReading: 'きょくたく',
  keyAttributes: [{ label: '合水穴', category: '合穴', element: '水' }],
}
```

- モードBの集約カード（要穴 → 経穴）と要穴表のマトリクスは、この配列から
  [`src/data/attributeGroups.ts`](src/data/attributeGroups.ts) が**自動生成**するため二重管理不要。
- 経絡そのものを増やす場合は `MERIDIANS` にメタ情報を追加。

## ディレクトリ構成

```
src/
  data/        meridians.ts（31カードの正）/ attributeGroups.ts（モードB・要穴表を自動生成）
  store/       useStore.ts（Zustand + localStorage 永続化）
  lib/         session.ts（出題リスト生成）/ stats.ts（集計・連続日数・苦手ランキング）/ format.ts
  components/  Flashcard / StatusButtons / TopBar / CompletionOverlay / ui/（Button, Panel, Segmented, ProgressRing, MeridianBadge）
  screens/     HomeScreen / StudyScreen / ProgressScreen / ReferenceScreen
  App.tsx, main.tsx, types.ts, index.css
```

## 公開 / デプロイ

**公開URL: https://lionemikosan-sketch.github.io/keiraku-flashcards/**

GitHub Pages の `gh-pages` ブランチ（ビルド成果物）で配信しています。
更新を反映するには、変更を `main` に push したうえで:

```bash
~/.local/bin/npm run deploy   # ビルド → gh-pages ブランチへ自動 push
```

`vite.config.ts` の `BASE`（`/keiraku-flashcards/`）はリポジトリ名と一致させる必要があります（本番ビルド時のみ適用）。

> 補足: GitHub Actions による自動デプロイにしたい場合は、トークンに `workflow` スコープを付与
> （`gh auth refresh -s workflow`）してから `.github/workflows/deploy.yml` を追加してください。
