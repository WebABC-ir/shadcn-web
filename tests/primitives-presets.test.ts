import { describe, expect, test } from "bun:test";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dir, "..");
const EXTENDED_PRIMITIVES = [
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

describe("extended primitive modules and logical styling", () => {
  test("each extended primitive wires @ui-sdk/web and avoids physical directional classes", () => {
    for (const name of EXTENDED_PRIMITIVES) {
      const source = fs.readFileSync(
        path.join(ROOT, "registry/ui", `${name}.ts`),
        "utf8",
      );
      expect(
        source.includes("@ui-sdk/web") ||
          source.includes("customElements.define"),
      ).toBe(true);
      expect(source).not.toMatch(/\b(ml|mr|pl|pr|left|right)-\[/);
    }
  });

  test("components.css defines selectors for extended primitives", () => {
    const css = fs.readFileSync(
      path.join(ROOT, "registry/styles/components.css"),
      "utf8",
    );
    for (const name of EXTENDED_PRIMITIVES) {
      expect(css).toContain(name);
    }
  });
});
