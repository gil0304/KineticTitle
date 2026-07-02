# KineticTitle.css

**Titles that move like cinema.**

Webページのタイトル・見出し・キービジュアル文字を、映画・MV・展示サイトのように動かせる CSS / JS / React ライブラリ。

```html
<h1 class="kt-title kt-cinema">My Portfolio</h1>
```

クラスを付けるだけで、タイトルがぼけから現れたり、映画タイトルのように出現したり、グリッチしたり、一文字ずつ表示されたりします。

## インストール

```bash
npm install kinetic-title
```

または CDN / 直接読み込み:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/kinetic-title@1/dist/kinetic-title.min.css">
<script src="https://cdn.jsdelivr.net/npm/kinetic-title@1/dist/kinetic-title.min.js"></script>
```

## 基本の使い方 (CSSのみ)

```html
<link rel="stylesheet" href="kinetic-title.css">

<h1 class="kt-title kt-cinema">My Portfolio</h1>
```

すべてのタイトルに基本クラス `.kt-title` を付け、エフェクトクラス `.kt-xxxx` を重ねます。

## JavaScript込みで使う

文字分割 (`data-kt-split`) やスクロール発火 (`kt-on-scroll`) を使う場合は JS を読み込みます。

```html
<link rel="stylesheet" href="kinetic-title.css">
<script src="kinetic-title.js"></script>

<h1 class="kt-title kt-letter" data-kt-split>Kinetic Title</h1>
<h2 class="kt-title kt-slide-up kt-on-scroll">About</h2>

<script>
  KineticTitle.init();
</script>
```

### JS API

| メソッド | 内容 |
| --- | --- |
| `KineticTitle.init(options?)` | 対象要素の一括初期化 (data-text付与 / 文字分割 / スクロール監視) |
| `KineticTitle.split(target, type?)` | テキストを `chars` / `words` / `lines` に分割 |
| `KineticTitle.play(target)` | アニメーションを再生 |
| `KineticTitle.pause(target)` | 一時停止 |
| `KineticTitle.reset(target)` | 再生前の状態に戻す |
| `KineticTitle.replay(target)` | 最初から再生し直す |
| `KineticTitle.observe(target, options?)` | スクロール表示時に発火 (`threshold` / `once` / `rootMargin`) |

`target` にはセレクタ文字列・Element・NodeList のいずれも渡せます。

## Reactで使う

```jsx
import { KineticTitle } from "kinetic-title/react"; // (公開時: @kinetic-title/react)
import "kinetic-title/react/styles.css";

export default function App() {
  return (
    <KineticTitle effect="cinema">
      My Portfolio
    </KineticTitle>
  );
}
```

```jsx
<KineticTitle
  as="h1"
  effect="glitch"
  size="display"
  speed="fast"
  split="chars"
  onScroll
  once
  threshold={0.5}
>
  ERROR CITY
</KineticTitle>
```

Next.js (App Router) では Client Component として利用します (コンポーネント側に `"use client"` 済み)。
詳細は [docs/react.md](docs/react.md) を参照。

## エフェクト一覧

| Effect | Class | 説明 |
| --- | --- | --- |
| Blur In | `kt-blur-in` | ぼけから表示 |
| Cinema | `kt-cinema` | 映画タイトル風 |
| Glitch | `kt-glitch` | グリッチ表示 |
| Slide Up | `kt-slide-up` | 下から出現 |
| Letter | `kt-letter` | 一文字ずつ表示 |
| Split | `kt-split` | 分割して表示 |
| Stretch | `kt-stretch` | 伸びながら表示 |
| Rotate | `kt-rotate` | 回転しながら表示 |
| Mask Reveal | `kt-mask-reveal` | マスクで表示 |
| Pop | `kt-pop` | ポップに表示 |

各エフェクトの詳細・CSS変数は [docs/effects.md](docs/effects.md) を参照。

## オプションクラス

| 種類 | クラス |
| --- | --- |
| 速度 | `kt-fast` / `kt-normal` / `kt-slow` |
| 遅延 | `kt-delay-1` (0.2s) 〜 `kt-delay-5` (1.0s) |
| ループ | `kt-loop` |
| サイズ | `kt-xs` / `kt-sm` / `kt-md` / `kt-lg` / `kt-xl` / `kt-display` |
| 配置 | `kt-left` / `kt-center` / `kt-right` |

## CSS変数でのカスタマイズ

```html
<h1
  class="kt-title kt-glitch"
  style="--kt-duration: 0.8s; --kt-color: #00ffcc;"
>
  ERROR CITY
</h1>
```

主な変数: `--kt-duration` `--kt-delay` `--kt-ease` `--kt-distance` `--kt-blur` `--kt-stagger` `--kt-glitch-color-a` `--kt-glitch-color-b` など。全一覧は [docs/effects.md](docs/effects.md)。

## アクセシビリティ

- `prefers-reduced-motion: reduce` 環境ではアニメーションを実質無効化します
- 文字分割時は元テキストを `aria-label` に保持し、分割spanに `aria-hidden="true"` を付与します

詳細は [docs/accessibility.md](docs/accessibility.md)。

## デモ

`demo/index.html` をブラウザで開くと、全エフェクトのギャラリー・スクロール発火デモ・文字分割デモ・利用シーン別デモを確認できます。React版のデモは `demo/react-demo/index.html`。

## 開発

```bash
npm install
npm run build   # src/ → dist/ (css / min.css / js / min.js / react)
```

## License

MIT
