import { describe, expect, test } from "bun:test";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dir, "..");

describe("RTL logical styles and standalone CSS", () => {
  test("registry/styles/components.css avoids physical left/right properties", () => {
    const css = fs.readFileSync(
      path.join(root, "registry", "styles", "components.css"),
      "utf8",
    );
    expect(css).not.toMatch(/\b(margin|padding)-(left|right)\s*:/);
    expect(css).not.toMatch(/\btext-align\s*:\s*(left|right)\b/);
  });

  test("all registry/ui modules import @ui-sdk/web and avoid physical left/right utilities", () => {
    const uiDir = path.join(root, "registry", "ui");
    const files = fs
      .readdirSync(uiDir)
      .filter((name) => name.endsWith(".ts"))
      .sort();

    expect(files.length).toBe(33);

    for (const file of files) {
      const source = fs.readFileSync(path.join(uiDir, file), "utf8");
      expect(source).toContain("@ui-sdk/web/");
      expect(source).not.toMatch(/\b(pl|pr|ml|mr|left|right)-\d/);
    }
  });
});
