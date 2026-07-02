import type * as React from "react";

/** 利用できるエフェクト名 (`kt-` プレフィックスなし) */
export type KineticEffect =
  | "blur-in"
  | "cinema"
  | "glitch"
  | "slide-up"
  | "letter"
  | "split"
  | "stretch"
  | "rotate"
  | "mask-reveal"
  | "pop";

/** サイズクラス (`kt-` プレフィックスなし) */
export type KineticSize = "xs" | "sm" | "md" | "lg" | "xl" | "display";

/** 再生速度 */
export type KineticSpeed = "fast" | "normal" | "slow";

/** 文字分割のタイプ */
export type KineticSplit = "chars" | "words" | "lines" | "none";

export type KineticTitleProps = {
  children: React.ReactNode;
  /** 出力するタグ (デフォルト: h1) */
  as?: keyof React.JSX.IntrinsicElements;
  /** エフェクト名 (例: "cinema" → kt-cinema) */
  effect?: KineticEffect;
  /** サイズ (例: "xl" → kt-xl) */
  size?: KineticSize;
  /** 再生速度 */
  speed?: KineticSpeed;
  /** 遅延秒数 (例: 0.4 → --kt-delay: 0.4s) */
  delay?: number;
  /** アニメーションをループ再生する */
  loop?: boolean;
  /** 文字分割のタイプ (children が文字列の場合のみ有効) */
  split?: KineticSplit;
  /** 表示領域に入ったタイミングで再生する */
  onScroll?: boolean;
  /** onScroll 時、一度だけ再生する (デフォルト: true) */
  once?: boolean;
  /** onScroll の発火しきい値 (デフォルト: 0.3) */
  threshold?: number;
  className?: string;
  style?: React.CSSProperties;
} & Omit<
  React.HTMLAttributes<HTMLElement>,
  // onScroll は「スクロール表示時に再生する」独自propとして使う
  // (ネイティブのscrollイベントが必要な場合は ref を利用する)
  "children" | "className" | "style" | "onScroll"
>;

/** インラインテキスト向け (span で出力) */
export type KineticTextProps = Omit<KineticTitleProps, "as">;

/** 見出しレベル指定向け (h1〜h6 で出力) */
export type KineticHeadingProps = Omit<KineticTitleProps, "as"> & {
  /** 見出しレベル (デフォルト: 1 → h1) */
  level?: 1 | 2 | 3 | 4 | 5 | 6;
};
