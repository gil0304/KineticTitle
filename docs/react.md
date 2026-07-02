# React / Next.js ガイド

KineticTitle は React / Next.js 向けのコンポーネントを提供します。

```bash
npm install kinetic-title
```

このリポジトリでは `kinetic-title/react` としてエクスポートしています (スコープ付きパッケージとして公開する場合は `@kinetic-title/react`)。

## 基本の使い方

```jsx
import { KineticTitle } from "kinetic-title/react";
import "kinetic-title/react/styles.css";

export default function Home() {
  return (
    <KineticTitle effect="cinema">
      My Portfolio
    </KineticTitle>
  );
}
```

## コンポーネント

| コンポーネント | 出力 | 用途 |
| --- | --- | --- |
| `<KineticTitle>` | 任意タグ (デフォルト `h1`) | 汎用タイトル |
| `<KineticHeading>` | `level` propで `h1`〜`h6` | 見出しレベルを明示したい場合 |
| `<KineticText>` | `span` | インラインテキスト |

## Props

```tsx
type KineticTitleProps = {
  children: React.ReactNode;
  as?: keyof React.JSX.IntrinsicElements; // 出力タグ (デフォルト: "h1")
  effect?: KineticEffect;                 // "cinema" など (kt- 不要)
  size?: KineticSize;                     // "xs" | "sm" | "md" | "lg" | "xl" | "display"
  speed?: "fast" | "normal" | "slow";
  delay?: number;                         // 秒。--kt-delay に変換される
  loop?: boolean;
  split?: "chars" | "words" | "lines" | "none";
  onScroll?: boolean;                     // 表示領域に入ったら再生
  once?: boolean;                         // 一度だけ再生 (デフォルト: true)
  threshold?: number;                     // 発火しきい値 (デフォルト: 0.3)
  className?: string;
  style?: React.CSSProperties;
};

type KineticEffect =
  | "blur-in" | "cinema" | "glitch" | "slide-up" | "letter"
  | "split" | "stretch" | "rotate" | "mask-reveal" | "pop";
```

## 使用例

### タグの変更

```jsx
<KineticTitle as="h2" effect="slide-up">About</KineticTitle>
// → <h2 class="kt-title kt-slide-up">About</h2>
```

### 文字分割

`children` が文字列の場合、コンポーネントが自動で span 構造を生成します (SSRでも同じHTMLが出力されます)。

```jsx
<KineticTitle effect="letter" split="chars">
  Kinetic Title
</KineticTitle>
```

出力:

```html
<h1 class="kt-title kt-letter kt-splitted" aria-label="Kinetic Title">
  <span class="kt-char" style="--kt-i:0" aria-hidden="true">K</span>
  ...
</h1>
```

`split="lines"` はレイアウト確定後に行を判定するため、クライアント側で行ごとの遅延が割り当てられます (SSR時は単語単位で出力し、マウント後に同じ行の単語へ同じ遅延を適用)。

### スクロール発火

```jsx
<KineticTitle effect="cinema" onScroll once threshold={0.5}>
  LAST TRAIN
</KineticTitle>
```

- IntersectionObserver を内部で使用
- SSR環境ではクライアントマウント後に監視を開始 (初期HTMLは `kt-ready` = 非表示状態)
- `once={false}` にすると、画面外に出るたびにリセットされ、再表示で再生します

### フル指定

```jsx
<KineticTitle
  as="h1"
  effect="glitch"
  size="display"
  speed="fast"
  loop
  split="chars"
>
  ERROR CITY
</KineticTitle>
```

## Next.js (App Router)

コンポーネントには `"use client"` ディレクティブが含まれているため、そのまま import して使えます。Server Component から利用する場合も追加設定は不要です。

```jsx
// app/page.tsx (Server Component)
import { KineticTitle } from "kinetic-title/react";
import "kinetic-title/react/styles.css";

export default function Page() {
  return (
    <KineticTitle effect="cinema" size="display">
      My Portfolio
    </KineticTitle>
  );
}
```

グローバルCSSの制約があるため、`styles.css` の import は `app/layout.tsx` などに置くのが確実です。

## glitch エフェクトと data-text

`effect="glitch"` かつ `children` が文字列の場合、`data-text` 属性は自動で付与されます。文字列以外の children を渡す場合は自分で `data-text` を指定してください。

```jsx
<KineticTitle effect="glitch" data-text="ERROR">
  <em>ERROR</em>
</KineticTitle>
```
