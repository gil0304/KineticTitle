/*!
 * kinetic-title.js
 * KineticTitle.css の補助スクリプト。
 * 文字の自動分割 / スクロール発火 / 再生・停止・リセット / 一括初期化 を提供する。
 *
 * 使い方:
 *   <script src="kinetic-title.js"></script>
 *   <script>KineticTitle.init();</script>
 *
 * (c) 2026 KineticTitle — MIT License
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.KineticTitle = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var VERSION = '1.0.0';

  /** 要素ごとの IntersectionObserver を保持する */
  var observers = typeof WeakMap !== 'undefined' ? new WeakMap() : null;
  var observedElements = [];

  /* ------------------------------------------------------------------
   * ユーティリティ
   * ------------------------------------------------------------------ */

  function isBrowser() {
    return typeof window !== 'undefined' && typeof document !== 'undefined';
  }

  /**
   * selector / Element / NodeList / Array のいずれも要素配列に解決する。
   */
  function resolve(target, rootEl) {
    if (!isBrowser() || target == null) return [];
    var scope = rootEl || document;
    if (typeof target === 'string') {
      return Array.prototype.slice.call(scope.querySelectorAll(target));
    }
    if (target instanceof Element) return [target];
    if (typeof target.length === 'number') {
      return Array.prototype.slice.call(target);
    }
    return [];
  }

  function dispatch(el, name, detail) {
    try {
      el.dispatchEvent(new CustomEvent(name, { bubbles: true, detail: detail || {} }));
    } catch (e) {
      /* CustomEvent 非対応環境では無視 */
    }
  }

  /**
   * 要素をDOM上で入れ直し、CSSアニメーション(疑似要素含む)を頭出しする。
   */
  function restartAnimations(el) {
    var parent = el.parentNode;
    if (!parent) return;
    var next = el.nextSibling;
    parent.removeChild(el);
    // reflow を挟んでから戻すことで確実にアニメーションが再スタートする
    void parent.offsetWidth;
    parent.insertBefore(el, next);
  }

  /**
   * 元テキストを取得する。分割済みなら data-kt-original を優先する。
   */
  function originalText(el) {
    return el.getAttribute('data-kt-original') || el.textContent || '';
  }

  /* ------------------------------------------------------------------
   * 文字分割
   * ------------------------------------------------------------------ */

  function makeUnit(className, text, index) {
    var span = document.createElement('span');
    span.className = className;
    span.textContent = text;
    span.setAttribute('aria-hidden', 'true');
    if (index != null) span.style.setProperty('--kt-i', String(index));
    return span;
  }

  function makeSpace(text) {
    var span = document.createElement('span');
    span.className = 'kt-space';
    span.textContent = text;
    span.setAttribute('aria-hidden', 'true');
    return span;
  }

  function splitChars(el, text) {
    var chars = Array.from ? Array.from(text) : text.split('');
    var i = 0;
    chars.forEach(function (ch) {
      if (/\s/.test(ch)) {
        el.appendChild(makeSpace(ch));
      } else {
        el.appendChild(makeUnit('kt-char', ch, i++));
      }
    });
    return i;
  }

  function splitWords(el, text) {
    var tokens = text.split(/(\s+)/);
    var i = 0;
    tokens.forEach(function (token) {
      if (!token) return;
      if (/^\s+$/.test(token)) {
        el.appendChild(makeSpace(token));
      } else {
        el.appendChild(makeUnit('kt-word', token, i++));
      }
    });
    return i;
  }

  /**
   * 行分割: 一旦単語分割してレイアウト確定後、offsetTop で行を判定する。
   */
  function splitLines(el, text) {
    splitWords(el, text);
    var units = Array.prototype.slice.call(el.children);
    var lines = [];
    var current = null;
    var currentTop = null;
    units.forEach(function (unit) {
      var top = unit.offsetTop;
      if (current === null || top !== currentTop) {
        current = [];
        currentTop = top;
        lines.push(current);
      }
      current.push(unit);
    });
    el.textContent = '';
    lines.forEach(function (lineUnits, index) {
      var line = document.createElement('span');
      line.className = 'kt-line';
      line.setAttribute('aria-hidden', 'true');
      line.style.setProperty('--kt-i', String(index));
      line.textContent = lineUnits
        .map(function (u) { return u.textContent; })
        .join('')
        .replace(/\s+$/, '');
      el.appendChild(line);
    });
    return lines.length;
  }

  /**
   * KineticTitle.split(selector, type)
   * 指定要素のテキストを span に分割する。
   * type: "chars" | "words" | "lines" | "none"
   */
  function split(target, type) {
    var els = resolve(target);
    els.forEach(function (el) {
      // すでに分割済みなら何もしない
      if (el.classList.contains('kt-splitted')) return;

      var mode = type || el.getAttribute('data-kt-split') || 'chars';
      if (mode === '' || mode === 'true') mode = 'chars';
      if (mode === 'none') return;

      var text = el.textContent.replace(/^\s+|\s+$/g, '').replace(/\s+/g, ' ');
      if (!text) return;

      // アクセシビリティ: 元テキストを保持し、分割spanは読み上げ対象外にする
      el.setAttribute('data-kt-original', text);
      if (!el.hasAttribute('aria-label')) el.setAttribute('aria-label', text);
      el.textContent = '';

      var total = 0;
      if (mode === 'words') total = splitWords(el, text);
      else if (mode === 'lines') total = splitLines(el, text);
      else total = splitChars(el, text);

      el.style.setProperty('--kt-total', String(total));
      el.classList.add('kt-splitted');
      dispatch(el, 'kt:split', { type: mode, total: total });
    });
    return els;
  }

  /**
   * KineticTitle.unsplit(selector)
   * 分割を解除して元のテキストに戻す。
   */
  function unsplit(target) {
    var els = resolve(target);
    els.forEach(function (el) {
      if (!el.classList.contains('kt-splitted')) return;
      el.textContent = el.getAttribute('data-kt-original') || el.textContent;
      el.classList.remove('kt-splitted');
      el.removeAttribute('data-kt-original');
      el.style.removeProperty('--kt-total');
    });
    return els;
  }

  /* ------------------------------------------------------------------
   * 再生制御
   * ------------------------------------------------------------------ */

  /**
   * KineticTitle.play(selector)
   * アニメーションを再生する。
   */
  function play(target) {
    var els = resolve(target);
    els.forEach(function (el) {
      el.classList.remove('kt-ready');
      el.classList.remove('kt-paused');
      el.classList.add('kt-visible');
      el.classList.add('kt-played');
      dispatch(el, 'kt:play');
    });
    return els;
  }

  /**
   * KineticTitle.pause(selector)
   * アニメーションを一時停止する。
   */
  function pause(target) {
    var els = resolve(target);
    els.forEach(function (el) {
      el.classList.add('kt-paused');
      dispatch(el, 'kt:pause');
    });
    return els;
  }

  /**
   * KineticTitle.reset(selector)
   * 再生前の状態(kt-ready)に戻す。
   */
  function reset(target) {
    var els = resolve(target);
    els.forEach(function (el) {
      el.classList.remove('kt-visible');
      el.classList.remove('kt-played');
      el.classList.remove('kt-paused');
      el.classList.add('kt-ready');
      restartAnimations(el);
      dispatch(el, 'kt:reset');
    });
    return els;
  }

  /**
   * KineticTitle.replay(selector)
   * アニメーションを最初から再生し直す。
   */
  function replay(target) {
    var els = resolve(target);
    els.forEach(function (el) {
      el.classList.remove('kt-ready');
      el.classList.remove('kt-paused');
      el.classList.add('kt-visible');
      el.classList.add('kt-played');
      restartAnimations(el);
      dispatch(el, 'kt:replay');
    });
    return els;
  }

  /* ------------------------------------------------------------------
   * スクロール発火 (IntersectionObserver)
   * ------------------------------------------------------------------ */

  function attrNumber(el, name, fallback) {
    var raw = el.getAttribute(name);
    if (raw == null || raw === '') return fallback;
    var value = parseFloat(raw);
    return isNaN(value) ? fallback : value;
  }

  function attrBool(el, name, fallback) {
    var raw = el.getAttribute(name);
    if (raw == null || raw === '') return fallback;
    return raw !== 'false';
  }

  /**
   * KineticTitle.observe(selector, options)
   * 要素が表示領域に入ったタイミングでアニメーションを発火する。
   * options: { threshold: 0.3, once: true, rootMargin: "0px" }
   */
  function observe(target, options) {
    var els = resolve(target);
    if (!isBrowser() || typeof IntersectionObserver === 'undefined') {
      // フォールバック: 監視できない環境では即再生
      play(els);
      return els;
    }

    var opts = options || {};

    els.forEach(function (el) {
      if (observers && observers.has(el)) return; // 二重監視を防ぐ

      var threshold = attrNumber(el, 'data-kt-threshold',
        opts.threshold != null ? opts.threshold : 0.3);
      var once = attrBool(el, 'data-kt-once',
        opts.once != null ? opts.once : true);
      var replayOnReenter = attrBool(el, 'data-kt-replay', !once);
      var delay = el.getAttribute('data-kt-delay');
      if (delay != null && delay !== '') {
        el.style.setProperty('--kt-delay', /[a-z]/i.test(delay) ? delay : delay + 's');
      }

      // 初期状態: 再生前で止めておく
      el.classList.add('kt-ready');

      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            el.classList.add('kt-visible');
            el.classList.remove('kt-ready');
            el.classList.add('kt-played');
            dispatch(el, 'kt:visible');
            if (once) {
              io.unobserve(el);
              if (observers) observers.delete(el);
            }
          } else if (!once && replayOnReenter && el.classList.contains('kt-played')) {
            // 画面外に出たら次の表示に備えてリセットする
            el.classList.remove('kt-visible');
            el.classList.remove('kt-played');
            el.classList.add('kt-ready');
            restartAnimations(el);
          }
        });
      }, {
        threshold: threshold,
        rootMargin: opts.rootMargin || '0px'
      });

      io.observe(el);
      if (observers) observers.set(el, io);
      observedElements.push(el);
    });

    return els;
  }

  /**
   * KineticTitle.unobserve(selector)
   * スクロール監視を解除する。
   */
  function unobserve(target) {
    var els = resolve(target);
    els.forEach(function (el) {
      if (observers && observers.has(el)) {
        observers.get(el).disconnect();
        observers.delete(el);
      }
    });
    return els;
  }

  /* ------------------------------------------------------------------
   * 初期化
   * ------------------------------------------------------------------ */

  /**
   * KineticTitle.init(options)
   * ページ内の KineticTitle 対象要素を一括初期化する。
   * options: { root?: Element, threshold?: number, once?: boolean, rootMargin?: string }
   */
  function init(options) {
    if (!isBrowser()) return [];
    var opts = options || {};
    var rootEl = opts.root || document;

    var titles = resolve('.kt-title', rootEl);

    titles.forEach(function (el) {
      // kt-glitch: 疑似要素用の data-text を自動付与する
      if (el.classList.contains('kt-glitch') && !el.hasAttribute('data-text')) {
        el.setAttribute('data-text', originalText(el).trim());
      }
      // data-kt-delay: 個別遅延を --kt-delay に反映する
      var delay = el.getAttribute('data-kt-delay');
      if (delay != null && delay !== '') {
        el.style.setProperty('--kt-delay', /[a-z]/i.test(delay) ? delay : delay + 's');
      }
    });

    // data-kt-split 要素の文字分割
    split(resolve('.kt-title[data-kt-split]', rootEl));

    // kt-on-scroll の監視
    observe(resolve('.kt-title.kt-on-scroll', rootEl), opts);

    dispatch(rootEl === document ? document.documentElement : rootEl, 'kt:init', {
      count: titles.length
    });
    return titles;
  }

  /**
   * KineticTitle.destroy()
   * すべてのスクロール監視を解除する。
   */
  function destroy() {
    observedElements.forEach(function (el) {
      if (observers && observers.has(el)) {
        observers.get(el).disconnect();
        observers.delete(el);
      }
    });
    observedElements = [];
  }

  return {
    version: VERSION,
    init: init,
    split: split,
    unsplit: unsplit,
    play: play,
    pause: pause,
    reset: reset,
    replay: replay,
    observe: observe,
    unobserve: unobserve,
    destroy: destroy
  };
});
