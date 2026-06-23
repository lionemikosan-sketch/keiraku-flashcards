// ───────────────────────────────────────────────────────────────────────────
// ドメイン型定義
// ───────────────────────────────────────────────────────────────────────────

/** 経絡の識別子（経穴コードの接頭辞と一致） */
export type MeridianId = 'PC' | 'TE' | 'GB' | 'LR';

/** 四肢のグループ */
export type LimbGroup = '上肢' | '下肢';

/** 学習状態 */
export type Status = 'new' | 'forgot' | 'known' | 'perfect';

/** 学習モード */
export type Mode = 'A' | 'B';
//  A = 経穴名 → 要穴名
//  B = 要穴名 → 経穴名（属性から該当経穴を答える）

/** 出題順 */
export type Order = 'sequential' | 'random';

/** 経絡のメタ情報 */
export interface Meridian {
  id: MeridianId;
  /** 正式名称（例：手の厥陰心包経） */
  fullName: string;
  /** 略称（例：心包経） */
  shortName: string;
  /** さらに短い表示用（例：心包） */
  tag: string;
  limbGroup: LimbGroup;
  /** 五行など補足 */
  element: string;
  /** Tailwind 用のアクセント色キー（pc / te / gb / lr） */
  accent: 'pc' | 'te' | 'gb' | 'lr';
}

/**
 * 要穴属性（1つの経穴が持つ属性の1要素）。
 * 五兪穴は category に加えて element（木火土金水）を持つ。
 */
export interface KeyAttribute {
  /** 表示用フルラベル（例：兪土穴 / 八脈交会穴（陰維脈）） */
  label: string;
  /** 集約・分類用カテゴリ（例：兪穴 / 八脈交会穴 / 原穴） */
  category: AttributeCategory;
  /** 五兪穴の五行（該当する場合のみ） */
  element?: '木' | '火' | '土' | '金' | '水';
  /** 八脈交会穴の通じる奇経、下合穴の腑 など補足 */
  note?: string;
}

/** 要穴のカテゴリ（モードB・要穴表の列に対応） */
export type AttributeCategory =
  | '井穴'
  | '滎穴'
  | '兪穴'
  | '経穴'
  | '合穴'
  | '原穴'
  | '絡穴'
  | '郄穴'
  | '八脈交会穴'
  | '下合穴'
  | '八会穴';

/** 経穴カード（モードAの1枚 = 出題の最小単位） */
export interface PointCard {
  /** 経穴コード（例：PC7）。カードIDとしても使用 */
  id: string;
  code: string;
  meridianId: MeridianId;
  /** 経穴名（例：大陵） */
  pointName: string;
  /** 読み（例：だいりょう） */
  pointReading: string;
  /** 要穴属性の配列 */
  keyAttributes: KeyAttribute[];
  limbGroup: LimbGroup;
}

/** モードB（要穴 → 経穴）の集約カード。経穴データから自動生成する。 */
export interface AttributeCard {
  /** 例：B:原穴 */
  id: string;
  category: AttributeCategory;
  /** 表面に出す見出し（例：原穴 / 八脈交会穴） */
  title: string;
  /** 補足サブタイトル（役割の説明） */
  subtitle: string;
  /** 該当する経穴（解答） */
  answers: AttributeAnswer[];
}

export interface AttributeAnswer {
  code: string;
  pointName: string;
  pointReading: string;
  meridianId: MeridianId;
  /** 五兪穴の五行や奇経など、答えに添える補足 */
  detail?: string;
}

/** 1カードの学習進捗 */
export interface CardProgress {
  status: Status;
  lastReviewedAt: number | null;
  reviewCount: number;
  forgotCount: number;
}

/** 進捗の集計結果 */
export interface ProgressSummary {
  total: number;
  studied: number;
  forgot: number;
  known: number;
  perfect: number;
  new: number;
  /** 0–100 */
  rate: number;
}
