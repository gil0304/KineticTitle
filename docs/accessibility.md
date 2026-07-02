# アクセシビリティガイド

KineticTitle は「動く文字」を扱うライブラリであるため、以下のアクセシビリティ対応を組み込んでいます。

## prefers-reduced-motion

ユーザーがOS側で「視差効果を減らす」を有効にしている場合、すべてのアニメーションを実質無効化します。

```css
@media (prefers-reduced-motion: reduce) {
  .kt-title,
  .kt-title::before,
  .kt-title::after,
  .kt-title * {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    animation-delay: 0s !important;
    transition-duration: 0.001ms !important;
  }

  /* グリッチの色ズレレイヤーは表示しない */
  .kt-glitch::before,
  .kt-glitch::after {
    content: none;
  }
}
```

- アニメーションは 0.001ms で即座に完了状態 (通常表示) になります
- `kt-loop` によるループも1回で止まります
- `kt-glitch` の色ズレ疑似要素は非表示になり、通常のテキストとして表示されます

## 文字分割時の読み上げ対応

文字分割 (`data-kt-split` / `split` prop) を行うと、スクリーンリーダーが一文字ずつ読み上げてしまう可能性があります。KineticTitle は分割時に以下を自動で行います。

```html
<h1 class="kt-title kt-letter kt-splitted"
    aria-label="Kinetic Title"
    data-kt-original="Kinetic Title">
  <span class="kt-char" style="--kt-i:0" aria-hidden="true">K</span>
  <span class="kt-char" style="--kt-i:1" aria-hidden="true">i</span>
  ...
</h1>
```

- 元のテキストを `aria-label` に保持 (既存の `aria-label` は上書きしない)
- 分割された span には `aria-hidden="true"` を付与
- `data-kt-original` に元テキストを保持し、`KineticTitle.unsplit()` で元に戻せる
- 見出しタグ (`h1` など) はそのまま維持されるため、文書構造は壊れない

## グリッチ演出の注意

`kt-glitch` は点滅・高速なズレを含むため、以下に配慮しています。

- 色ズレレイヤーはアニメーション全体の前半 (約40%) のみ表示され、激しい点滅が持続しない
- `kt-loop` と併用する場合は `--kt-duration` を長め (2s以上) にして点滅の間隔を空けることを推奨
- `prefers-reduced-motion` 時は色ズレレイヤー自体を描画しない
- ズレ量 (`--kt-glitch-distance`) のデフォルトは 3px と控えめで、読みやすさを損なわない

光過敏性発作のリスクを避けるため、**1秒間に3回以上の激しい点滅になるような設定 (極端に短い `--kt-duration` でのループ) は避けてください**。

## グリッチ演出と重複テキスト

`kt-glitch` の疑似要素は `content: attr(data-text)` による装飾目的の複製です。疑似要素の内容はアクセシビリティツリーに露出しますが、装飾レイヤーであることを踏まえ、`data-text` には必ず本文と同じテキストを設定してください (`KineticTitle.init()` 使用時は自動で同じテキストが設定されます)。

## スクロール発火と初期非表示

`kt-on-scroll` はJSが動くまで `kt-ready` (アニメーション0%で停止 = 多くのエフェクトで透明) 状態になります。JSが無効な環境ではクラスが付与されないため、テキストは通常どおり表示されます。JSありでIntersectionObserver非対応の環境では、フォールバックとして即座に再生されます。

## 推奨事項

- 見出しには意味のあるタグ (`h1`〜`h6`) を使う
- 本文など長いテキストには文字分割を使わない (演出はタイトル・短いフレーズに留める)
- 重要な情報がアニメーション完了前に読めない時間を長くしすぎない (`--kt-delay` の使いすぎに注意)
