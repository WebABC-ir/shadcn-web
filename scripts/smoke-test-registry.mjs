#!/usr/bin/env node
/**
 * Clean-room zero-React Web Components smoke test for built `public/r/*.json` manifests.
 *
 * Materializes all 25 registry items from `public/r/` into a temporary blank
 * Vite + Tailwind CSS v4 Web Components project (zero React, zero Lit),
 * verifies dependency integrity and relative imports, and compiles with Vite.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const root = process.cwd();
const registryDir = path.join(root, "public", "r");
const indexPath = path.join(registryDir, "index.json");

if (!fs.existsSync(indexPath)) {
  throw new Error(
    "Missing public/r/index.json. Run `bun run build` before `bun run test:smoke`.",
  );
}

const index = JSON.parse(fs.readFileSync(indexPath, "utf8"));
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "shadcn-web-smoke-"));

try {
  // Symlink node_modules so the clean-room Vite + Tailwind v4 build runs offline.
  fs.symlinkSync(
    path.join(root, "node_modules"),
    path.join(tmpDir, "node_modules"),
    "dir",
  );

  // Write a zero-React, zero-Lit Web Components package.json & Vite config.
  fs.writeFileSync(
    path.join(tmpDir, "package.json"),
    JSON.stringify(
      {
        name: "shadcn-web-smoke-consumer",
        private: true,
        type: "module",
      },
      null,
      2,
    ) + "\n",
    "utf8",
  );

  fs.writeFileSync(
    path.join(tmpDir, "vite.config.ts"),
    `import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [tailwindcss()],
});
`,
    "utf8",
  );

  const installedNames = new Set();
  const uiModulePaths = [];

  for (const entry of index.items) {
    const manifestPath = path.join(registryDir, `${entry.name}.json`);
    if (!fs.existsSync(manifestPath)) {
      throw new Error(`Missing manifest: public/r/${entry.name}.json`);
    }

    const item = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
    installedNames.add(item.name);

    // Enforce zero React / zero Lit dependencies across every registry item.
    for (const dep of item.dependencies ?? []) {
      if (/^(react|react-dom|@ui-sdk\/react|lit|jquery)$/.test(dep)) {
        throw new Error(
          `Disallowed runtime dependency "${dep}" in public/r/${entry.name}.json`,
        );
      }
    }

    for (const file of item.files ?? []) {
      const targetPath = path.join(tmpDir, file.path);
      fs.mkdirSync(path.dirname(targetPath), { recursive: true });
      fs.writeFileSync(targetPath, file.content, "utf8");
      if (item.type === "registry:ui" && file.path.endsWith(".ts")) {
        uiModulePaths.push(`./${file.path}`);
      }
    }
  }

  // Verify every registryDependency resolves to an installed manifest.
  for (const entry of index.items) {
    const item = JSON.parse(
      fs.readFileSync(path.join(registryDir, `${entry.name}.json`), "utf8"),
    );
    for (const regDep of item.registryDependencies ?? []) {
      if (!installedNames.has(regDep)) {
        throw new Error(
          `Unresolved registryDependency "${regDep}" in public/r/${entry.name}.json`,
        );
      }
    }
  }

  // Wire a minimal zero-React Web Components entry importing tokens, agent, and all 21 UI primitives.
  const mainImports = [
    `import "./registry/styles/theme.css";`,
    `import { mountAgentBridge } from "./registry/lib/agent";`,
    ...uiModulePaths.map((p) => `import "${p}";`),
    `mountAgentBridge();`,
  ].join("\n");

  fs.writeFileSync(path.join(tmpDir, "main.ts"), `${mainImports}\n`, "utf8");
  fs.writeFileSync(
    path.join(tmpDir, "index.html"),
    `<!doctype html>
<html lang="en" dir="ltr" data-shadcn-style="vega">
  <head>
    <meta charset="UTF-8" />
    <title>shadcn-web clean-room smoke test</title>
  </head>
  <body>
    <ui-button><button type="button">OK</button></ui-button>
    <ui-checkbox><ui-checkbox-indicator aria-hidden="true">✓</ui-checkbox-indicator></ui-checkbox>
    <ui-switch><ui-switch-thumb></ui-switch-thumb></ui-switch>
    <script type="module" src="/main.ts"></script>
  </body>
</html>
`,
    "utf8",
  );

  execFileSync(
    process.execPath,
    [
      "--bun",
      path.join(root, "node_modules", "vite", "bin", "vite.js"),
      "build",
    ],
    {
      cwd: tmpDir,
      stdio: "pipe",
    },
  );

  // Confirm the production output exists and contains zero React runtime markers.
  const assetsDir = path.join(tmpDir, "dist", "assets");
  const builtFiles = fs.readdirSync(assetsDir);
  const jsFiles = builtFiles.filter((name) => name.endsWith(".js"));
  const cssFiles = builtFiles.filter((name) => name.endsWith(".css"));

  if (jsFiles.length === 0 || cssFiles.length === 0) {
    throw new Error("Smoke build did not emit expected JS and CSS assets.");
  }

  for (const jsFile of jsFiles) {
    const bundle = fs.readFileSync(path.join(assetsDir, jsFile), "utf8");
    if (
      bundle.includes("react-dom") ||
      bundle.includes("__SECRET_INTERNALS_DO_NOT_USE")
    ) {
      throw new Error(`Unexpected React runtime artifact in ${jsFile}`);
    }
  }

  console.log(
    `Smoke test passed: materialized ${installedNames.size} registry manifests (${uiModulePaths.length} UI primitives) into a clean zero-React Vite + Tailwind v4 Web Components app and built ${jsFiles.length} JS + ${cssFiles.length} CSS bundles.`,
  );
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
