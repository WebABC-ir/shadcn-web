#!/usr/bin/env node
/**
 * Zero-dependency shadcn CLI registry builder.
 * Reads registry.json and emits public/r/<name>.json + public/r/index.json
 * with embedded file contents compatible with `npx shadcn@latest add`.
 */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const registryPath = path.join(root, "registry.json");
const outDir = path.join(root, "public", "r");

const manifest = JSON.parse(fs.readFileSync(registryPath, "utf8"));
fs.mkdirSync(outDir, { recursive: true });

const index = [];

for (const item of manifest.items) {
  const files = item.files.map((fileSpec) => {
    const absPath = path.join(root, fileSpec.path);
    const content = fs.readFileSync(absPath, "utf8");
    return {
      path: fileSpec.path,
      type: fileSpec.type,
      content,
    };
  });

  const payload = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: item.name,
    type: item.type,
    ...(item.title ? { title: item.title } : {}),
    ...(item.description ? { description: item.description } : {}),
    ...(item.dependencies ? { dependencies: item.dependencies } : {}),
    ...(item.registryDependencies
      ? { registryDependencies: item.registryDependencies }
      : {}),
    files,
  };

  const target = path.join(outDir, `${item.name}.json`);
  fs.writeFileSync(target, JSON.stringify(payload, null, 2) + "\n", "utf8");
  index.push({
    name: item.name,
    type: item.type,
    title: item.title ?? item.name,
    files: item.files.map((f) => f.path),
  });
  console.log(`Built public/r/${item.name}.json`);
}

fs.writeFileSync(
  path.join(outDir, "index.json"),
  JSON.stringify({ name: manifest.name, items: index }, null, 2) + "\n",
  "utf8",
);
console.log(`Built public/r/index.json (${index.length} items)`);
