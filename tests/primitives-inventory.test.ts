import { describe, expect, test } from "bun:test";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dir, "..");

const EXPECTED_PRIMITIVES = [
  "button",
  "dialog",
  "combobox",
  "tabs",
  "popover",
  "alert-dialog",
  "drawer",
  "select",
  "accordion",
  "toast",
  "toggle-group",
  "navigation-menu",
  "date-picker",
  "slider",
  "command",
  "tooltip",
  "checkbox",
  "switch",
  "radio",
  "menu",
  "carousel",
  "field",
  "input",
  "textarea",
  "collapsible",
  "progress",
  "separator",
  "avatar",
  "hover-card",
  "pagination",
  "meter",
  "scroll-area",
  "toolbar",
  "number-input",
  "otp-input",
  "password-input",
  "rating",
  "segmented-control",
  "menubar",
  "autocomplete",
  "date-input",
  "time-input",
  "file-input",
  "listbox",
  "resizable",
  "color-picker",
  "image-cropper",
  "label",
  "timeline",
  "token-input",
  "tree",
  "trigger-menu",
  "waterfall",
] as const;

describe("53-primitive registry inventory", () => {
  test("registry.json declares all 53 ui primitives without duplicates", () => {
    const manifest = JSON.parse(
      fs.readFileSync(path.join(ROOT, "registry.json"), "utf8"),
    ) as { items: Array<{ name: string; type: string }> };

    const uiItems = manifest.items
      .filter((item) => item.type === "registry:ui")
      .map((item) => item.name);

    expect(new Set(uiItems).size).toBe(uiItems.length);
    expect(uiItems.length).toBe(53);

    for (const primitive of EXPECTED_PRIMITIVES) {
      expect(uiItems).toContain(primitive);
    }
  });

  test("every primitive module exists, avoids React/Lit, and exports symbols", () => {
    for (const primitive of EXPECTED_PRIMITIVES) {
      const filePath = path.join(ROOT, "registry/ui", `${primitive}.ts`);
      expect(fs.existsSync(filePath)).toBe(true);

      const source = fs.readFileSync(filePath, "utf8");
      expect(source).not.toMatch(/\bfrom\s+["']react["']/);
      expect(source).not.toMatch(/\bfrom\s+["']lit["']/);
      expect(source).toMatch(
        /export\s+(const|function|class|type|interface|\{)/,
      );
    }
  });
});
