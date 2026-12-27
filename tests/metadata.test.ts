import { describe, expect, test } from "bun:test";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dir, "..");

describe("registry & IDE metadata outputs", () => {
  test("public/r/index.json contains all 25 registry items including 21 UI primitives", () => {
    const indexPath = path.join(root, "public", "r", "index.json");
    expect(fs.existsSync(indexPath)).toBe(true);

    const index = JSON.parse(fs.readFileSync(indexPath, "utf8")) as {
      name: string;
      items: Array<{ name: string; type: string; files: string[] }>;
    };

    expect(index.name).toBe("shadcn-web");
    expect(index.items.length).toBe(25);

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
    ]);
  });

  test("custom-elements.json covers all 23 backing @ui-sdk/web modules", () => {
    const cemPath = path.join(root, "custom-elements.json");
    expect(fs.existsSync(cemPath)).toBe(true);

    const cem = JSON.parse(fs.readFileSync(cemPath, "utf8")) as {
      schemaVersion: string;
      modules: Array<{ path: string }>;
    };

    expect(cem.schemaVersion).toBe("2.1.0");
    expect(cem.modules.length).toBe(23);

    const modulePaths = new Set(cem.modules.map((m) => m.path));
    for (const entry of [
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
    ]) {
      expect(modulePaths.has(`dist/entries/${entry}.js`)).toBe(true);
    }
  });

  test("html-custom-data.json includes core custom element tags for VS Code autocomplete", () => {
    const hcdPath = path.join(root, "html-custom-data.json");
    expect(fs.existsSync(hcdPath)).toBe(true);

    const hcd = JSON.parse(fs.readFileSync(hcdPath, "utf8")) as {
      version: number;
      tags: Array<{ name: string }>;
    };

    expect(hcd.version).toBe(1.1);
    const tagNames = new Set(hcd.tags.map((t) => t.name));

    for (const expectedTag of [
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
    ]) {
      expect(tagNames.has(expectedTag)).toBe(true);
    }
  });
});
