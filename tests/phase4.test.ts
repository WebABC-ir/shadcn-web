import { describe, expect, test } from "bun:test";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dir, "..");

const PHASE_4_FILES = [
  "registry/ui/tooltip.ts",
  "registry/ui/checkbox.ts",
  "registry/ui/switch.ts",
  "registry/ui/radio.ts",
  "registry/ui/menu.ts",
  "registry/ui/carousel.ts",
];

describe("Phase 4 primitives", () => {
  test("every Phase 4 module exists and imports its @ui-sdk/web entry", () => {
    for (const rel of PHASE_4_FILES) {
      const abs = path.join(root, rel);
      expect(fs.existsSync(abs)).toBe(true);
      const source = fs.readFileSync(abs, "utf8");
      const entry = path.basename(rel, ".ts");
      expect(source).toContain(`import "@ui-sdk/web/${entry}";`);
      expect(source).not.toMatch(/\b(pl|pr|ml|mr|left|right)-\d/);
    }
  });
});
