"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/react/index.ts
var index_exports = {};
__export(index_exports, {
  KineticHeading: () => KineticHeading,
  KineticText: () => KineticText,
  KineticTitle: () => KineticTitle
});
module.exports = __toCommonJS(index_exports);

// src/react/KineticTitle.tsx
var React = __toESM(require("react"));
var import_jsx_runtime = require("react/jsx-runtime");
function childrenToText(children) {
  if (typeof children === "string") return children;
  if (typeof children === "number") return String(children);
  if (Array.isArray(children)) {
    const parts = children.map(childrenToText);
    if (parts.every((p) => p !== null)) return parts.join("");
  }
  return null;
}
function renderSplit(text, mode) {
  const nodes = [];
  let index = 0;
  if (mode === "chars") {
    Array.from(text).forEach((ch, key) => {
      if (/\s/.test(ch)) {
        nodes.push(
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "kt-space", "aria-hidden": "true", children: ch }, key)
        );
      } else {
        nodes.push(
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "span",
            {
              className: "kt-char",
              "aria-hidden": "true",
              style: { "--kt-i": index++ },
              children: ch
            },
            key
          )
        );
      }
    });
    return nodes;
  }
  text.split(/(\s+)/).forEach((token, key) => {
    if (!token) return;
    if (/^\s+$/.test(token)) {
      nodes.push(
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "kt-space", "aria-hidden": "true", children: token }, key)
      );
    } else {
      nodes.push(
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "span",
          {
            className: "kt-word",
            "aria-hidden": "true",
            style: { "--kt-i": index++ },
            children: token
          },
          key
        )
      );
    }
  });
  return nodes;
}
function restartAnimations(el) {
  const parent = el.parentNode;
  if (!parent) return;
  const next = el.nextSibling;
  parent.removeChild(el);
  void parent.offsetWidth;
  parent.insertBefore(el, next);
}
var KineticTitle = React.forwardRef(
  function KineticTitle2(props, forwardedRef) {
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
    const innerRef = React.useRef(null);
    const setRef = React.useCallback(
      (node) => {
        innerRef.current = node;
        if (typeof forwardedRef === "function") forwardedRef(node);
        else if (forwardedRef) forwardedRef.current = node;
      },
      [forwardedRef]
    );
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
    React.useLayoutEffect(() => {
      if (!isSplit || split !== "lines") return;
      const el = innerRef.current;
      if (!el) return;
      const units = el.querySelectorAll(".kt-word");
      let lineIndex = -1;
      let lastTop = null;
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
    const mergedStyle = { ...style };
    if (delay != null) {
      mergedStyle["--kt-delay"] = `${delay}s`;
    }
    const extraAttrs = {};
    if (effect === "glitch" && text !== null) {
      extraAttrs["data-text"] = text;
    }
    if (isSplit) {
      extraAttrs["aria-label"] = text;
    }
    const Tag = as;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      Tag,
      {
        ref: setRef,
        className: classes.join(" "),
        style: mergedStyle,
        ...extraAttrs,
        ...rest,
        children: isSplit ? renderSplit(text, split) : children
      }
    );
  }
);
var KineticText = React.forwardRef(
  function KineticText2(props, ref) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KineticTitle, { ref, as: "span", ...props });
  }
);
var KineticHeading = React.forwardRef(
  function KineticHeading2(props, ref) {
    const { level = 1, ...rest } = props;
    const tag = `h${level}`;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KineticTitle, { ref, as: tag, ...rest });
  }
);
