/**
 * kinetic-title コアAPIの型定義。
 *
 * ```ts
 * import KineticTitle from "kinetic-title";
 * import "kinetic-title/styles.css";
 *
 * KineticTitle.init();
 * ```
 */

/** セレクタ文字列 / 要素 / 要素リストのいずれかを対象に取れる */
export type KineticTarget = string | Element | NodeList | Element[];

export type KineticSplitType = "chars" | "words" | "lines" | "none";

export interface KineticInitOptions {
  /** 検索の起点となる要素 (デフォルト: document) */
  root?: Element | Document;
  /** kt-on-scroll の発火しきい値 (デフォルト: 0.3) */
  threshold?: number;
  /** 一度だけ再生するか (デフォルト: true) */
  once?: boolean;
  /** IntersectionObserver の rootMargin (デフォルト: "0px") */
  rootMargin?: string;
}

export interface KineticObserveOptions {
  /** 発火しきい値 (デフォルト: 0.3) */
  threshold?: number;
  /** 一度だけ再生するか (デフォルト: true) */
  once?: boolean;
  /** IntersectionObserver の rootMargin (デフォルト: "0px") */
  rootMargin?: string;
}

export interface KineticTitleStatic {
  /** ライブラリのバージョン */
  readonly version: string;

  /** ページ内の KineticTitle 対象要素を一括初期化する */
  init(options?: KineticInitOptions): Element[];

  /** テキストを kt-char / kt-word / kt-line の span に分割する */
  split(target: KineticTarget, type?: KineticSplitType): Element[];

  /** 分割を解除して元のテキストに戻す */
  unsplit(target: KineticTarget): Element[];

  /** アニメーションを再生する */
  play(target: KineticTarget): Element[];

  /** アニメーションを一時停止する */
  pause(target: KineticTarget): Element[];

  /** 再生前の状態 (kt-ready) に戻す */
  reset(target: KineticTarget): Element[];

  /** アニメーションを最初から再生し直す */
  replay(target: KineticTarget): Element[];

  /** 表示領域に入ったタイミングでアニメーションを発火する */
  observe(target: KineticTarget, options?: KineticObserveOptions): Element[];

  /** スクロール監視を解除する */
  unobserve(target: KineticTarget): Element[];

  /** すべてのスクロール監視を解除する */
  destroy(): void;
}

declare const KineticTitle: KineticTitleStatic;

export default KineticTitle;

declare global {
  interface Window {
    /** <script> 読み込み時のグローバルオブジェクト */
    KineticTitle: KineticTitleStatic;
  }
}
