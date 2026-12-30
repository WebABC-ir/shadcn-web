#!/usr/bin/env node
/**
 * Zero-dependency standalone CSS bundler & minifier for WordPress / plain HTML drops.
 */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const outDir = path.join(root, "dist", "css");
fs.mkdirSync(outDir, { recursive: true });

function minifyCss(css) {
  return (
    css
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/\s+/g, " ")
      .replace(/\s*([{};,>~])\s*/g, "$1")
      .replace(/:\s+/g, ":")
      .replace(/;}/g, "}")
      .trim() + "\n"
  );
}

const sources = [
  "registry/styles/tokens.css",
  "registry/styles/presets.css",
  "registry/styles/components.css",
];

const combined = sources
  .map((rel) => fs.readFileSync(path.join(root, rel), "utf8"))
  .join("\n");

const minCombined = minifyCss(combined);
fs.writeFileSync(path.join(outDir, "shadcn-web.min.css"), minCombined, "utf8");
console.log(`Built dist/css/shadcn-web.min.css (${minCombined.length} B)`);

for (const rel of sources) {
  const name = path.basename(rel, ".css");
  const min = minifyCss(fs.readFileSync(path.join(root, rel), "utf8"));
  fs.writeFileSync(path.join(outDir, `${name}.min.css`), min, "utf8");
  console.log(`Built dist/css/${name}.min.css (${min.length} B)`);
}
