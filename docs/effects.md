# エフェクトリファレンス

すべてのエフェクトは基本クラス `.kt-title` と組み合わせて使います。

```html
<h1 class="kt-title kt-cinema">TITLE</h1>
```

---

## kt-blur-in — Blur In

ぼけた文字が徐々にピントが合うように表示される。静かなポートフォリオ、写真作品、展示サイト向け。

```html
<h1 class="kt-title kt-blur-in">MEMORY ROOM</h1>
```

| 変数 | 初期値 | 内容 |
| --- | --- | --- |
| `--kt-blur` | `20px` | 開始時のぼかし量 |
| `--kt-duration` | `1.4s` | 再生時間 |
| `--kt-opacity-from` | `0` | 開始透明度 |
| `--kt-opacity-to` | `1` | 終了透明度 |

---

## kt-cinema — Cinema

映画タイトルのように、字間が詰まりながらゆっくり現れる。映画風LP、SceneScroll.jsのシーンタイトル向け。

```html
<h1 class="kt-title kt-cinema">LAST TRAIN</h1>
```

| 変数 | 初期値 | 内容 |
| --- | --- | --- |
| `--kt-scale-from` | `0.96` | 開始スケール |
| `--kt-scale-to` | `1` | 終了スケール |
| `--kt-duration` | `2s` | 再生時間 |
| `--kt-letter-spacing-from` | `0.16em` | 開始字間 |
| `--kt-letter-spacing-to` | `0.04em` | 終了字間 |

---

## kt-glitch — Glitch

文字が一瞬乱れてから表示されるグリッチ演出。SF系サイト、404ページ、デジタル作品向け。

疑似要素 `::before` / `::after` に同じテキストを重ねるため、**`data-text` 属性が必要**です。`KineticTitle.init()` を使えば自動で付与されます。

```html
<!-- CSSのみで使う場合 -->
<h1 class="kt-title kt-glitch" data-text="ERROR">ERROR</h1>

<!-- JS利用時は data-text 不要 (自動付与) -->
<h1 class="kt-title kt-glitch">ERROR</h1>
<script>KineticTitle.init();</script>
```

| 変数 | 初期値 | 内容 |
| --- | --- | --- |
| `--kt-glitch-color-a` | `cyan` | 色ズレレイヤーA |
| `--kt-glitch-color-b` | `red` | 色ズレレイヤーB |
| `--kt-glitch-distance` | `3px` | ズレ量 |
| `--kt-duration` | `0.9s` | 再生時間 |

ループさせる場合は `kt-loop` を併用し、`--kt-duration` を長め (2s以上) にすると点滅間隔が空いて見やすくなります。

---

## kt-slide-up — Slide Up

文字が下から上に滑り込む汎用エフェクト。セクション見出しなどどこでも使えます。

```html
<h2 class="kt-title kt-slide-up">About</h2>
```

| 変数 | 初期値 | 内容 |
| --- | --- | --- |
| `--kt-distance` | `32px` | 移動距離 |
| `--kt-duration` | `0.8s` | 再生時間 |

---

## kt-letter — Letter

文字が一文字ずつ順番に表示される。`data-kt-split` による文字分割が必要です (未分割時は単純なフェードにフォールバック)。

```html
<h1 class="kt-title kt-letter" data-kt-split>Kinetic Title</h1>
<script>KineticTitle.init();</script>
```

| 変数 | 初期値 | 内容 |
| --- | --- | --- |
| `--kt-stagger` | `0.045s` | 文字ごとの遅延 |
| `--kt-duration` | `0.6s` | 1文字の再生時間 |
| `--kt-distance` | `12px` | 移動距離 |

---

## kt-split — Split

文字が左右に分かれた状態から中央に揃う。`data-kt-split` 推奨 (未分割時は字間が閉じる動きにフォールバック)。

```html
<h1 class="kt-title kt-split" data-kt-split>Gallery Room</h1>
```

| 変数 | 初期値 | 内容 |
| --- | --- | --- |
| `--kt-split-distance` | `40px` | 分かれる距離 |
| `--kt-stagger` | `0.03s` | 文字ごとの遅延 |

---

## kt-stretch — Stretch

文字が縦に伸びた状態から定位置に収まる。ファッション・雑誌・ポスター風ページ向け。

```html
<h1 class="kt-title kt-stretch">PORTFOLIO</h1>
```

| 変数 | 初期値 | 内容 |
| --- | --- | --- |
| `--kt-scale-y-from` | `1.8` | 開始の縦スケール |
| `--kt-scale-x-from` | `0.9` | 開始の横スケール |
| `--kt-duration` | `1s` | 再生時間 |

---

## kt-rotate — Rotate

文字全体が少し回転しながら出現する。カジュアル・ポップな作品向け。

```html
<h1 class="kt-title kt-rotate">SUMMER WORKS</h1>
```

| 変数 | 初期値 | 内容 |
| --- | --- | --- |
| `--kt-rotate-from` | `-4deg` | 開始角度 |
| `--kt-rotate-to` | `0deg` | 終了角度 |
| `--kt-duration` | `0.9s` | 再生時間 |

---

## kt-mask-reveal — Mask Reveal

マスクで隠された状態から表示される。高級感のあるLP、展示サイト向け。

```html
<!-- 横方向 (デフォルト) -->
<h1 class="kt-title kt-mask-reveal">EXHIBITION</h1>

<!-- 縦方向 -->
<h1 class="kt-title kt-mask-reveal kt-vertical">EXHIBITION</h1>
```

| 変数 | 初期値 | 内容 |
| --- | --- | --- |
| `--kt-duration` | `1.1s` | 再生時間 |
| `--kt-mask-t/r/b/l` | `0 / 100% / 0 / 0` | マスクの開始inset値 |

`kt-vertical` は `--kt-mask-r: 0; --kt-mask-b: 100%;` のショートハンドです。

---

## kt-pop — Pop

短く軽い動きでポンと表示される。ラベル・小見出し・「NEW」バッジなどに。

```html
<p class="kt-title kt-pop">NEW</p>
```

| 変数 | 初期値 | 内容 |
| --- | --- | --- |
| `--kt-duration` | `0.45s` | 再生時間 |

---

# オプションクラス

## 速度

| クラス | 内容 |
| --- | --- |
| `kt-fast` | 短い時間で再生 (×0.55) |
| `kt-normal` | 標準速度 |
| `kt-slow` | ゆっくり再生 (×1.8) |

速度クラスは各エフェクト固有の `--kt-duration` に係数を掛けるため、どのエフェクトとも組み合わせられます。

## 遅延

| クラス | 遅延 |
| --- | --- |
| `kt-delay-1` | 0.2s |
| `kt-delay-2` | 0.4s |
| `kt-delay-3` | 0.6s |
| `kt-delay-4` | 0.8s |
| `kt-delay-5` | 1.0s |

## ループ

`kt-loop` でアニメーションを繰り返します。`kt-glitch` などに向いています。`kt-cinema` などの一度きりの演出には非推奨です。

## サイズ

| クラス | font-size | 用途 |
| --- | --- | --- |
| `kt-xs` | `clamp(0.75rem, 1.2vw, 0.9rem)` | 小さいラベル |
| `kt-sm` | `clamp(1rem, 2vw, 1.5rem)` | 小見出し |
| `kt-md` | `clamp(1.5rem, 4vw, 3rem)` | 通常見出し |
| `kt-lg` | `clamp(2.5rem, 7vw, 6rem)` | 大見出し |
| `kt-xl` | `clamp(4rem, 10vw, 9rem)` | ヒーロータイトル |
| `kt-display` | `clamp(5rem, 14vw, 14rem)` | 画面いっぱいの巨大タイトル |

## 配置

`kt-left` / `kt-center` / `kt-right`

## 再生状態

| クラス | 内容 |
| --- | --- |
| `kt-ready` | 再生前 (0%で停止) |
| `kt-paused` | 一時停止 |
| `kt-visible` | 表示領域に入った状態 |
| `kt-played` | 再生済み |

これらは主に JS が付け外しします。手動で `kt-paused` を付けて止めることもできます。

---

# グローバルCSS変数一覧

```css
:root {
  --kt-duration: 1s;
  --kt-delay: 0s;
  --kt-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --kt-distance: 24px;
  --kt-blur: 16px;
  --kt-color: currentColor;
  --kt-stagger: 0.04s;
}
```

| 変数 | 内容 | 初期値 |
| --- | --- | --- |
| `--kt-duration` | アニメーション時間 | `1s` |
| `--kt-delay` | 遅延 | `0s` |
| `--kt-ease` | イージング | `cubic-bezier(0.22, 1, 0.36, 1)` |
| `--kt-distance` | 移動距離 | `24px` |
| `--kt-blur` | ぼかし量 | `16px` |
| `--kt-color` | 文字色 | `currentColor` |
| `--kt-stagger` | 文字ごとの遅延 | `0.04s` |
| `--kt-glitch-color-a` | グリッチ色A | `cyan` |
| `--kt-glitch-color-b` | グリッチ色B | `red` |
| `--kt-glitch-distance` | グリッチのズレ量 | `3px` |
| `--kt-scale-from` | 開始スケール | `0.96` |
| `--kt-scale-to` | 終了スケール | `1` |
| `--kt-rotate-from` | 開始角度 | `-4deg` |
| `--kt-rotate-to` | 終了角度 | `0deg` |

要素ごとに `style` 属性で上書きできます:

```html
<h1 class="kt-title kt-glitch" style="--kt-duration: 0.8s; --kt-color: #00ffcc;">
  ERROR CITY
</h1>
```
