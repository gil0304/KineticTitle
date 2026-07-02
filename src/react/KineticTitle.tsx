"use client";

import * as React from "react";
import type {
  KineticHeadingProps,
  KineticSplit,
  KineticTextProps,
  KineticTitleProps,
} from "./types";

/* ------------------------------------------------------------------
 * ヘルパー
 * ------------------------------------------------------------------ */

/** children からプレーンテキストを取り出す (分割・data-text に使う) */
function childrenToText(children: React.ReactNode): string | null {
  if (typeof children === "string") return children;
  if (typeof children === "number") return String(children);
  if (Array.isArray(children)) {
    const parts = children.map(childrenToText);
    if (parts.every((p) => p !== null)) return parts.join("");
  }
  return null;
}

/** テキストを kt-char / kt-word / kt-space の span 群に変換する */
function renderSplit(text: string, mode: KineticSplit): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let index = 0;

  if (mode === "chars") {
    Array.from(text).forEach((ch, key) => {
      if (/\s/.test(ch)) {
        nodes.push(
          <span key={key} className="kt-space" aria-hidden="true">
            {ch}
          </span>
        );
      } else {
        nodes.push(
          <span
            key={key}
            className="kt-char"
            aria-hidden="true"
            style={{ "--kt-i": index++ } as React.CSSProperties}
          >
            {ch}
          </span>
        );
      }
    });
    return nodes;
  }

  // words / lines はまず単語単位で出力する
  // (lines はマウント後にレイアウトを測定して行ごとの --kt-i を割り当てる)
  text.split(/(\s+)/).forEach((token, key) => {
    if (!token) return;
    if (/^\s+$/.test(token)) {
      nodes.push(
        <span key={key} className="kt-space" aria-hidden="true">
          {token}
        </span>
      );
    } else {
      nodes.push(
        <span
          key={key}
          className="kt-word"
          aria-hidden="true"
          style={{ "--kt-i": index++ } as React.CSSProperties}
        >
          {token}
        </span>
      );
    }
  });
  return nodes;
}

/** DOMから外して戻すことでCSSアニメーション(疑似要素含む)を頭出しする */
function restartAnimations(el: HTMLElement) {
  const parent = el.parentNode;
  if (!parent) return;
  const next = el.nextSibling;
  parent.removeChild(el);
  void (parent as HTMLElement).offsetWidth;
  parent.insertBefore(el, next);
}

/* ------------------------------------------------------------------
 * <KineticTitle>
 * ------------------------------------------------------------------ */

export const KineticTitle = React.forwardRef<HTMLElement, KineticTitleProps>(
  function KineticTitle(props, forwardedRef) {
    const {
      children,
      as = "h1",
      effect,
      size,
      speed,
      delay,
      loop = false,
      split = "none",
      onScroll = false,
      once = true,
      threshold = 0.3,
      className,
      style,
      ...rest
    } = props;

    const innerRef = React.useRef<HTMLElement | null>(null);
    const setRef = React.useCallback(
      (node: HTMLElement | null) => {
        innerRef.current = node;
        if (typeof forwardedRef === "function") forwardedRef(node);
        else if (forwardedRef) forwardedRef.current = node;
      },
      [forwardedRef]
    );

    // onScroll 時の再生状態。SSRでは常に "ready" で出力し、
    // クライアントマウント後に IntersectionObserver で "visible" に切り替える。
    const [visible, setVisible] = React.useState(false);

    React.useEffect(() => {
      if (!onScroll) return;
      const el = innerRef.current;
      if (!el) return;
      if (typeof IntersectionObserver === "undefined") {
        setVisible(true);
        return;
      }
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setVisible(true);
              if (once) io.unobserve(el);
            } else if (!once) {
              // 次の表示に備えてリセットする
              setVisible(false);
              if (el.classList.contains("kt-played")) restartAnimations(el);
            }
          }
        },
        { threshold }
      );
      io.observe(el);
      return () => io.disconnect();
    }, [onScroll, once, threshold]);

    const text = childrenToText(children);
    const isSplit = split !== "none" && text !== null;

    // lines 分割: レイアウト確定後に行を判定し、同じ行の単語に同じ --kt-i を与える
    React.useLayoutEffect(() => {
      if (!isSplit || split !== "lines") return;
      const el = innerRef.current;
      if (!el) return;
      const units = el.querySelectorAll<HTMLElement>(".kt-word");
      let lineIndex = -1;
      let lastTop: number | null = null;
      units.forEach((unit) => {
        const top = unit.offsetTop;
        if (lastTop === null || top !== lastTop) {
          lineIndex += 1;
          lastTop = top;
        }
        unit.style.setProperty("--kt-i", String(lineIndex));
      });
    }, [isSplit, split, text]);

    const classes = ["kt-title"];
    if (effect) classes.push(`kt-${effect}`);
    if (size) classes.push(`kt-${size}`);
    if (speed && speed !== "normal") classes.push(`kt-${speed}`);
    if (loop) classes.push("kt-loop");
    if (isSplit) classes.push("kt-splitted");
    if (onScroll) {
      classes.push("kt-on-scroll");
      classes.push(visible ? "kt-visible" : "kt-ready");
      if (visible) classes.push("kt-played");
    }
    if (className) classes.push(className);

    const mergedStyle: React.CSSProperties = { ...style };
    if (delay != null) {
      (mergedStyle as Record<string, unknown>)["--kt-delay"] = `${delay}s`;
    }

    const extraAttrs: Record<string, unknown> = {};
    if (effect === "glitch" && text !== null) {
      extraAttrs["data-text"] = text;
    }
    if (isSplit) {
      extraAttrs["aria-label"] = text;
    }

    const Tag = as as React.ElementType;

    return (
      <Tag
        ref={setRef}
        className={classes.join(" ")}
        style={mergedStyle}
        {...extraAttrs}
        {...rest}
      >
        {isSplit ? renderSplit(text as string, split) : children}
      </Tag>
    );
  }
);

/* ------------------------------------------------------------------
 * <KineticText> — インラインテキスト向け (span)
 * ------------------------------------------------------------------ */

export const KineticText = React.forwardRef<HTMLElement, KineticTextProps>(
  function KineticText(props, ref) {
    return <KineticTitle ref={ref} as="span" {...props} />;
  }
);

/* ------------------------------------------------------------------
 * <KineticHeading> — 見出しレベル指定向け (h1〜h6)
 * ------------------------------------------------------------------ */

export const KineticHeading = React.forwardRef<HTMLElement, KineticHeadingProps>(
  function KineticHeading(props, ref) {
    const { level = 1, ...rest } = props;
    const tag = `h${level}` as keyof React.JSX.IntrinsicElements;
    return <KineticTitle ref={ref} as={tag} {...rest} />;
  }
);
