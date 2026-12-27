import { describe, expect, test } from "bun:test";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dir, "..");

const BACKING_MODULES = [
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
  "overlays",
  "toggle",
  "navigation-menu",
  "date-picker",
  "calendar",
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
];

const CORE_TAGS = [
  "ui-button",
  "ui-dialog",
  "ui-combobox",
  "ui-tabs",
  "ui-tabs-tab",
  "ui-popover",
  "ui-alert-dialog",
  "ui-alert-dialog-close",
  "ui-drawer",
  "ui-select",
  "ui-accordion",
  "ui-toast-region",
  "ui-overlay-host",
  "ui-toggle-group",
  "ui-navigation-menu",
  "ui-date-picker",
  "ui-calendar",
  "ui-slider",
  "ui-command",
  "ui-tooltip",
  "ui-checkbox",
  "ui-switch",
  "ui-radio-group",
  "ui-menu",
  "ui-carousel",
  "ui-field",
  "ui-input",
  "ui-textarea",
  "ui-collapsible",
  "ui-progress",
  "ui-separator",
  "ui-avatar",
  "ui-hover-card",
  "ui-pagination",
  "ui-meter",
  "ui-scroll-area",
  "ui-toolbar",
  "ui-number-input",
  "ui-otp-input",
  "ui-password-input",
  "ui-rating",
  "ui-segmented-control",
  "ui-menubar",
  "ui-autocomplete",
  "ui-date-input",
  "ui-time-input",
  "ui-file-input",
  "ui-listbox",
  "ui-resizable",
  "ui-color-picker",
  "ui-image-cropper",
  "ui-label",
  "ui-timeline",
  "ui-token-input",
  "ui-tree",
  "ui-trigger-menu",
  "ui-waterfall",
];

describe("IDE and Custom Elements metadata", () => {
  test("custom-elements.json covers all 55 backing @ui-sdk/web modules", () => {
    const cemPath = path.join(root, "custom-elements.json");
    expect(fs.existsSync(cemPath)).toBe(true);

    const cem = JSON.parse(fs.readFileSync(cemPath, "utf8")) as {
      schemaVersion: string;
      modules: Array<{ path: string }>;
    };

    expect(cem.schemaVersion).toBe("2.1.0");
    expect(cem.modules.length).toBe(BACKING_MODULES.length);

    const modulePaths = new Set(cem.modules.map((m) => m.path));
    for (const entry of BACKING_MODULES) {
      expect(modulePaths.has(`dist/entries/${entry}.js`)).toBe(true);
    }
  });

  test("html-custom-data.json includes all registered custom element tags", () => {
    const hcdPath = path.join(root, "html-custom-data.json");
    expect(fs.existsSync(hcdPath)).toBe(true);

    const hcd = JSON.parse(fs.readFileSync(hcdPath, "utf8")) as {
      version: number;
      tags: Array<{ name: string }>;
    };

    expect(hcd.version).toBe(1.1);
    const tagNames = new Set(hcd.tags.map((t) => t.name));

    for (const tag of CORE_TAGS) {
      expect(tagNames.has(tag)).toBe(true);
    }
  });
});
