import { describe, expect, test } from "bun:test";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dir, "..");

describe("registry manifest and built index", () => {
  test("every file declared in registry.json exists on disk", () => {
    const manifest = JSON.parse(
      fs.readFileSync(path.join(root, "registry.json"), "utf8"),
    ) as { items: Array<{ files: Array<{ path: string }> }> };

    expect(Array.isArray(manifest.items)).toBe(true);
    for (const item of manifest.items) {
      for (const file of item.files) {
        expect(fs.existsSync(path.join(root, file.path))).toBe(true);
      }
    }
  });

  test("public/r/index.json contains all 130 items and 126 UI components", () => {
    const indexPath = path.join(root, "public", "r", "index.json");
    expect(fs.existsSync(indexPath)).toBe(true);

    const index = JSON.parse(fs.readFileSync(indexPath, "utf8")) as {
      name: string;
      items: Array<{ name: string; type: string; files: string[] }>;
    };

    expect(index.name).toBe("shadcn-web");
    expect(index.items.length).toBe(130);

    const uiNames = index.items
      .filter((item) => item.type === "registry:ui")
      .map((item) => item.name);

    expect(uiNames).toEqual([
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
      "swatches",
      "mini-cart",
      "quick-view",
      "product-gallery",
      "sticky-atc",
      "filter-bar",
      "stepper",
      "marquee",
      "code-tabs",
      "floating-label",
      "password-strength",
      "scroll-spy",
      "inline-edit",
      "confirm-button",
      "split-button",
      "loading-button",
      "new-items-pill",
      "reorder-list",
      "blur-up-image",
      "hold-to-confirm",
      "expanding-search",
      "hide-on-scroll",
      "spark-bars",
      "segment-meter",
      "live-activity",
      "icon-morph",
      "snap-carousel",
      "slider-detents",
      "sticky-header",
      "animated-pagination",
      "scroll-shadow",
      "command-bar",
      "theme-toggle",
      "embed-lite",
      "content-toggle",
      "hotspot",
      "typed",
      "tilt",
      "reveal",
      "popup",
      "range-slider",
      "toast-trigger",
      "content-slider",
      "event-calendar",
      "date-popover",
      "sheet",
      "mega-menu",
    ]);
  });
});
