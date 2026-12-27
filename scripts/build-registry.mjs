#!/usr/bin/env node
/**
 * Zero-dependency shadcn CLI registry & IDE metadata builder.
 *
 * 1. Reads registry.json and emits public/r/<name>.json + public/r/index.json
 *    with embedded file contents compatible with `npx shadcn@latest add`.
 * 2. Filters @ui-sdk/web's custom-elements.json and html-custom-data.json to
 *    the exact primitives shipped by shadcn-web, writing them to both the repo
 *    root (for VS Code / IDE tooling) and public/r/ (for hosted consumers).
 */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const registryPath = path.join(root, "registry.json");
const outDir = path.join(root, "public", "r");

/**
 * Exact `@ui-sdk/web/*` entry modules backing the 53 shadcn-web UI primitives
 * (plus `overlays` for `<ui-overlay-host>` and `calendar` embedded by `date-picker`).
 */
const UI_SDK_ENTRIES = new Set([
  "accordion",
  "alert-dialog",
  "autocomplete",
  "avatar",
  "button",
  "calendar",
  "carousel",
  "checkbox",
  "collapsible",
  "color-picker",
  "combobox",
  "command",
  "date-input",
  "date-picker",
  "dialog",
  "drawer",
  "field",
  "file-input",
  "hover-card",
  "image-cropper",
  "input",
  "label",
  "listbox",
  "menu",
  "menubar",
  "meter",
  "navigation-menu",
  "number-input",
  "otp-input",
  "overlays",
  "pagination",
  "password-input",
  "popover",
  "progress",
  "radio",
  "rating",
  "resizable",
  "scroll-area",
  "segmented-control",
  "select",
  "separator",
  "slider",
  "switch",
  "tabs",
  "textarea",
  "time-input",
  "timeline",
  "toast",
  "toggle",
  "token-input",
  "toolbar",
  "tooltip",
  "tree",
  "trigger-menu",
  "waterfall",
]);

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

// Collect native Light DOM <sc-*> custom elements from registry/ui/*.ts
const uiDir = path.join(root, "registry", "ui");
const nativeElements = [];
for (const file of fs
  .readdirSync(uiDir)
  .filter((name) => name.endsWith(".ts"))
  .sort()) {
  const source = fs.readFileSync(path.join(uiDir, file), "utf8");
  const defMatch =
    /customElements\.define\(\s*"(sc-[a-z0-9-]+)"\s*,\s*([A-Za-z0-9_]+)\s*\)/.exec(
      source,
    );
  if (!defMatch) continue;
  const [, tagName, className] = defMatch;
  const docMatch = /\/\*\*([\s\S]*?)\*\//.exec(source);
  const summary = docMatch
    ? docMatch[1]
        .replace(/^\s*\*\s?/gm, "")
        .replace(/\s+/g, " ")
        .trim()
    : `Native Light DOM custom element <${tagName}>.`;

  nativeElements.push({
    file: `registry/ui/${file}`,
    tagName,
    className,
    summary,
  });
}

// Emit filtered Custom Elements Manifest (custom-elements.json)
const uiSdkDir = path.join(root, "node_modules", "@ui-sdk", "web");
const sourceCemPath = path.join(uiSdkDir, "custom-elements.json");
if (fs.existsSync(sourceCemPath)) {
  const sourceCem = JSON.parse(fs.readFileSync(sourceCemPath, "utf8"));
  const filteredModules = (sourceCem.modules ?? []).filter((mod) => {
    const match = /^dist\/entries\/([^/]+)\.js$/.exec(mod.path ?? "");
    return match !== null && UI_SDK_ENTRIES.has(match[1]);
  });

  const nativeModules = nativeElements.map((el) => ({
    kind: "javascript-module",
    path: el.file,
    declarations: [
      {
        kind: "class",
        name: el.className,
        description: el.summary,
        tagName: el.tagName,
        customElement: true,
        superclass: { name: "HTMLElement" },
      },
    ],
    exports: [
      {
        kind: "custom-element-definition",
        name: el.tagName,
        declaration: { name: el.className, module: el.file },
      },
    ],
  }));

  const filteredCem = {
    schemaVersion: sourceCem.schemaVersion ?? "2.1.0",
    readme: "",
    modules: [...filteredModules, ...nativeModules],
  };

  const cemJson = JSON.stringify(filteredCem, null, 2) + "\n";
  fs.writeFileSync(path.join(root, "custom-elements.json"), cemJson, "utf8");
  fs.writeFileSync(path.join(outDir, "custom-elements.json"), cemJson, "utf8");
  console.log(
    `Built custom-elements.json (${filteredCem.modules.length} modules: ${filteredModules.length} @ui-sdk/web + ${nativeModules.length} native)`,
  );
}

// Emit filtered VS Code HTML Custom Data (html-custom-data.json)
const sourceHcdPath = path.join(uiSdkDir, "html-custom-data.json");
if (fs.existsSync(sourceHcdPath)) {
  const sourceHcd = JSON.parse(fs.readFileSync(sourceHcdPath, "utf8"));
  const filteredTags = (sourceHcd.tags ?? []).filter((tag) => {
    const desc =
      typeof tag.description === "string"
        ? tag.description
        : (tag.description?.value ?? "");
    const match = /import "@ui-sdk\/web\/([^"]+)"/.exec(desc);
    return match !== null && UI_SDK_ENTRIES.has(match[1]);
  });

  const nativeTags = nativeElements.map((el) => ({
    name: el.tagName,
    description: {
      kind: "markdown",
      value: `${el.summary}\n\n\`import "${el.file}";\``,
    },
  }));

  const filteredHcd = {
    version: sourceHcd.version ?? 1.1,
    tags: [...filteredTags, ...nativeTags],
    ...(sourceHcd.globalAttributes
      ? { globalAttributes: sourceHcd.globalAttributes }
      : {}),
    ...(sourceHcd.valueSets ? { valueSets: sourceHcd.valueSets } : {}),
  };

  const hcdJson = JSON.stringify(filteredHcd, null, 2) + "\n";
  fs.writeFileSync(path.join(root, "html-custom-data.json"), hcdJson, "utf8");
  fs.writeFileSync(path.join(outDir, "html-custom-data.json"), hcdJson, "utf8");
  console.log(
    `Built html-custom-data.json (${filteredHcd.tags.length} tags: ${filteredTags.length} @ui-sdk/web + ${nativeTags.length} native)`,
  );
}
