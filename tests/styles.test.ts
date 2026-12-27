import { describe, expect, test } from "bun:test";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dir, "..");

const ZERO_JS_FOUNDATIONS = new Set([
  "alert.ts",
  "badge.ts",
  "blockquote.ts",
  "breadcrumbs.ts",
  "button-group.ts",
  "card.ts",
  "code-block.ts",
  "empty-state.ts",
  "kbd.ts",
  "skeleton.ts",
  "spinner.ts",
  "steps.ts",
]);

describe("RTL logical styles and standalone CSS", () => {
  test("registry/styles/components.css avoids physical left/right properties", () => {
    const css = fs.readFileSync(
      path.join(root, "registry", "styles", "components.css"),
      "utf8",
    );
    expect(css).not.toMatch(/\b(margin|padding)-(left|right)\s*:/);
    expect(css).not.toMatch(/\btext-align\s*:\s*(left|right)\b/);

    for (const selector of [
      ".sc-alert",
      ".sc-badge",
      ".sc-breadcrumbs-list",
      ".sc-button-group",
      ".sc-card",
      ".sc-empty-state",
      ".sc-kbd",
      ".sc-skeleton",
      ".sc-spinner",
      ".sc-steps",
      ".sc-blockquote",
      ".sc-code-block",
    ]) {
      expect(css).toContain(selector);
    }
  });

  test("all registry/ui modules use pure logical utilities and @ui-sdk/web where interactive", () => {
    const uiDir = path.join(root, "registry", "ui");
    const files = fs
      .readdirSync(uiDir)
      .filter((name) => name.endsWith(".ts"))
      .sort();

    expect(files.length).toBe(65);

    for (const file of files) {
      const source = fs.readFileSync(path.join(uiDir, file), "utf8");
      if (ZERO_JS_FOUNDATIONS.has(file)) {
        expect(source).not.toContain("@ui-sdk/web/");
      } else {
        expect(source).toContain("@ui-sdk/web/");
      }
      expect(source).not.toMatch(/\b(pl|pr|ml|mr|left|right)-\d/);
    }
  });
});
