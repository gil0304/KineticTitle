/**
 * KineticTitle build script
 * src/ から dist/ を生成する:
 *   - kinetic-title.css / kinetic-title.min.css
 *   - kinetic-title.js  / kinetic-title.min.js
 *   - react/index.mjs, react/index.cjs, react/*.d.ts, react/styles.css
 */
import { build, transform } from "esbuild";
import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { execSync } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const src = (p) => resolve(root, "src", p);
const dist = (p) => resolve(root, "dist", p);

await mkdir(dist("react"), { recursive: true });

/* ---- CSS ---- */
await copyFile(src("kinetic-title.css"), dist("kinetic-title.css"));
await copyFile(src("kinetic-title.css"), dist("react/styles.css"));

const css = await readFile(src("kinetic-title.css"), "utf8");
const minCss = await transform(css, { loader: "css", minify: true });
await writeFile(dist("kinetic-title.min.css"), minCss.code);

/* ---- Core JS ---- */
await copyFile(src("kinetic-title.js"), dist("kinetic-title.js"));
await copyFile(src("kinetic-title.d.ts"), dist("kinetic-title.d.ts"));

const js = await readFile(src("kinetic-title.js"), "utf8");
const minJs = await transform(js, { loader: "js", minify: true, target: "es2017" });
await writeFile(dist("kinetic-title.min.js"), minJs.code);

/* ---- React (ESM / CJS) ---- */
const reactCommon = {
  entryPoints: [src("react/index.ts")],
  bundle: true,
  external: ["react", "react/jsx-runtime", "react-dom"],
  jsx: "automatic",
  target: "es2019",
};

await build({ ...reactCommon, format: "esm", outfile: dist("react/index.mjs") });
await build({ ...reactCommon, format: "cjs", outfile: dist("react/index.cjs") });

/* ---- 型定義 (.d.ts) ---- */
execSync("npx tsc -p tsconfig.json", { cwd: root, stdio: "inherit" });

console.log("build complete → dist/");
