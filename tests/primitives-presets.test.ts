import { describe, expect, test } from "bun:test";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dir, "..");
const NEWER_PRIMITIVES = [
  "tooltip",
  "checkbox",
  "switch",
  "radio",
  "menu",
  "carousel",
] as const;

describe("newer primitive modules and logical styling", () => {
  test("each newer primitive wires @ui-sdk/web and avoids physical directional classes", () => {
    for (const name of NEWER_PRIMITIVES) {
      const source = fs.readFileSync(
        path.join(ROOT, "registry/ui", `${name}.ts`),
        "utf8",
      );
      expect(source).toContain("@ui-sdk/web");
      expect(source).not.toMatch(/\b(ml|mr|pl|pr|left|right)-\[/);
    }
  });

  test("components.css defines selectors for newer primitives", () => {
    const css = fs.readFileSync(
      path.join(ROOT, "registry/styles/components.css"),
      "utf8",
    );
    for (const name of NEWER_PRIMITIVES) {
      expect(css).toContain(name);
    }
  });
});
