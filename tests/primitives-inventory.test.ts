import { describe, expect, test } from "bun:test";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dir, "..");

const UI_SDK_PRIMITIVES = [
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

const ZERO_JS_FOUNDATIONS = [
  "alert",
  "badge",
  "breadcrumbs",
  "button-group",
  "card",
  "empty-state",
  "kbd",
  "skeleton",
  "spinner",
  "steps",
  "blockquote",
  "code-block",
] as const;

const NATIVE_WIDGETS = [
  "copy-button",
  "before-after",
  "announcement-bar",
  "show-more",
  "pricing-toggle",
  "data-table",
  "lightbox",
  "toc",
  "countdown",
  "counter",
  "back-to-top",
  "reading-progress",
  "sidebar",
  "infinite-scroll",
] as const;

const COMMERCE_KIT = [
  "swatches",
  "mini-cart",
  "quick-view",
  "product-gallery",
  "sticky-atc",
  "filter-bar",
] as const;

const WORKFLOW_UX_KIT = [
  "stepper",
  "marquee",
  "code-tabs",
  "floating-label",
  "password-strength",
  "scroll-spy",
] as const;

const MICRO_UI_KIT = [
  "inline-edit",
  "confirm-button",
  "split-button",
  "loading-button",
  "new-items-pill",
  "reorder-list",
] as const;

const MOTION_FEEDBACK_KIT = [
  "blur-up-image",
  "hold-to-confirm",
  "expanding-search",
  "hide-on-scroll",
  "spark-bars",
  "segment-meter",
  "live-activity",
  "icon-morph",
] as const;

const LAYOUT_SURFACES_KIT = [
  "snap-carousel",
  "slider-detents",
  "sticky-header",
  "animated-pagination",
  "scroll-shadow",
  "command-bar",
] as const;

const STANDALONE_AND_PARITY_KIT = [
  "aspect-ratio",
  "attachment",
  "bubble",
  "chart",
  "checkbox-group",
  "context-menu",
  "direction",
  "fieldset",
  "form",
  "input-group",
  "item",
  "marker",
  "message",
  "message-scroller",
  "native-select",
  "questionnaire",
  "table",
  "toggle",
  "trace",
  "bottom-nav",
  "code-diff",
  "cookie-consent",
  "json-viewer",
  "phone-input",
  "prompt-input",
] as const;

const ALL_COMPONENTS = [
  ...UI_SDK_PRIMITIVES,
  ...ZERO_JS_FOUNDATIONS,
  ...NATIVE_WIDGETS,
  ...COMMERCE_KIT,
  ...WORKFLOW_UX_KIT,
  ...MICRO_UI_KIT,
  ...MOTION_FEEDBACK_KIT,
  ...LAYOUT_SURFACES_KIT,
  ...STANDALONE_AND_PARITY_KIT,
] as const;

describe("167-component registry inventory (53 @ui-sdk/web + 12 foundations + 14 native widgets + 6 commerce kit + 6 workflow/form UX + 6 micro-UI + 8 motion/feedback + 6 layout/surfaces + 31 extended/admin primitives + 19 shadcn/ui & Base UI parity)", () => {
  test("registry.json declares all 167 ui components without duplicates", () => {
    const manifest = JSON.parse(
      fs.readFileSync(path.join(ROOT, "registry.json"), "utf8"),
    ) as { items: Array<{ name: string; type: string }> };

    const uiItems = manifest.items
      .filter((item) => item.type === "registry:ui")
      .map((item) => item.name);

    expect(new Set(uiItems).size).toBe(uiItems.length);
    expect(uiItems.length).toBe(167);

    for (const name of ALL_COMPONENTS) {
      expect(uiItems).toContain(name);
    }
  });

  test("every component module exists, avoids React/Lit, and exports symbols", () => {
    for (const name of ALL_COMPONENTS) {
      const filePath = path.join(ROOT, "registry/ui", `${name}.ts`);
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
