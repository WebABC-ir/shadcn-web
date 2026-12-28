#!/usr/bin/env bun
/**
 * Re-syncs self-hosted `shadcn-web` ESM bundles, motion assets, CSS, and
 * canonical category manifests into every sibling WordPress theme & plugin.
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const wpContent = path.resolve(root, "../wp-content");

const CONSUMERS = [
  "themes/shadcn-wp-theme",
  "plugins/shadcn-blocks",
  "plugins/webabc-seo-ai",
  "plugins/webabc-commerce-ir",
  "plugins/webabc-ops",
  "plugins/webabc-sqlite",
];

let synced = 0;
let skipped = 0;

for (const rel of CONSUMERS) {
  const dir = path.join(wpContent, rel);
  const script = path.join(dir, "scripts/sync-shadcn-web.mjs");
  if (!fs.existsSync(script)) {
    console.log(`[skip] ${rel} (missing scripts/sync-shadcn-web.mjs)`);
    skipped++;
    continue;
  }
  console.log(`[sync] ${rel}`);
  const res = spawnSync("bun", ["scripts/sync-shadcn-web.mjs"], {
    cwd: dir,
    stdio: "inherit",
  });
  if (res.status !== 0) {
    console.error(`[fail] ${rel} exited with code ${res.status}`);
    process.exit(res.status ?? 1);
  }
  synced++;
}

console.log(`Done: ${synced} consumers synced, ${skipped} skipped.`);
