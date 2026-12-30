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

const NATIVE_SC_TAGS = [
  "sc-animated-pagination",
  "sc-announcement-bar",
  "sc-back-to-top",
  "sc-before-after",
  "sc-blur-up-image",
  "sc-code-tabs",
  "sc-command-bar",
  "sc-confirm-button",
  "sc-content-slider",
  "sc-content-toggle",
  "sc-copy-button",
  "sc-countdown",
  "sc-counter",
  "sc-data-table",
  "sc-date-popover",
  "sc-embed-lite",
  "sc-event-calendar",
  "sc-expanding-search",
  "sc-filter-bar",
  "sc-floating-label",
  "sc-hide-on-scroll",
  "sc-hold-to-confirm",
  "sc-hotspot",
  "sc-icon-morph",
  "sc-infinite-scroll",
  "sc-inline-edit",
  "sc-lightbox",
  "sc-live-activity",
  "sc-loading-button",
  "sc-marquee",
  "sc-mega-menu",
  "sc-mini-cart",
  "sc-new-items-pill",
  "sc-password-strength",
  "sc-popup",
  "sc-pricing-toggle",
  "sc-product-gallery",
  "sc-quick-view",
  "sc-range-slider",
  "sc-reading-progress",
  "sc-reorder-list",
  "sc-reveal",
  "sc-scroll-shadow",
  "sc-scroll-spy",
  "sc-segment-meter",
  "sc-sheet",
  "sc-show-more",
  "sc-sidebar",
  "sc-slider-detents",
  "sc-snap-carousel",
  "sc-spark-bars",
  "sc-split-button",
  "sc-stepper",
  "sc-sticky-atc",
  "sc-sticky-header",
  "sc-swatches",
  "sc-theme-toggle",
  "sc-tilt",
  "sc-toast-trigger",
  "sc-toc",
  "sc-typed",
  "sc-collapsible-banner",
  "sc-filter-grid",
  "sc-heat-cells",
  "sc-inline-validation",
  "sc-number-stepper",
  "sc-quota-ring",
  "sc-reaction-bar",
  "sc-segmented-control",
  "sc-skeleton-swap",
  "sc-sortable-table",
  "sc-spring-switch",
  "sc-status-tag",
  "sc-streaming-text",
  "sc-tag-input",
  "sc-task-steps",
  "sc-tooltip-group",
  "sc-wizard-steps",
  "sc-chart",
  "sc-checkbox-group",
  "sc-context-menu",
  "sc-direction",
  "sc-form",
  "sc-message-scroller",
  "sc-questionnaire",
  "sc-bottom-nav",
  "sc-code-diff",
  "sc-cookie-consent",
  "sc-json-viewer",
  "sc-phone-input",
  "sc-prompt-input",
  "sc-trace",
];

describe("IDE and Custom Elements metadata", () => {
  test("custom-elements.json covers all 55 backing @ui-sdk/web modules and 92 native sc-* modules", () => {
    const cemPath = path.join(root, "custom-elements.json");
    expect(fs.existsSync(cemPath)).toBe(true);

    const cem = JSON.parse(fs.readFileSync(cemPath, "utf8")) as {
      schemaVersion: string;
      modules: Array<{ path: string }>;
    };

    expect(cem.schemaVersion).toBe("2.1.0");
    expect(cem.modules.length).toBe(
      BACKING_MODULES.length + NATIVE_SC_TAGS.length,
    );

    const modulePaths = new Set(cem.modules.map((m) => m.path));
    for (const entry of BACKING_MODULES) {
      expect(modulePaths.has(`dist/entries/${entry}.js`)).toBe(true);
    }
    for (const tag of NATIVE_SC_TAGS) {
      const file = tag.replace(/^sc-/, "");
      expect(modulePaths.has(`registry/ui/${file}.ts`)).toBe(true);
    }
  });

  test("html-custom-data.json includes all registered @ui-sdk/web and native sc-* tags", () => {
    const hcdPath = path.join(root, "html-custom-data.json");
    expect(fs.existsSync(hcdPath)).toBe(true);

    const hcd = JSON.parse(fs.readFileSync(hcdPath, "utf8")) as {
      version: number;
      tags: Array<{ name: string }>;
    };

    expect(hcd.version).toBe(1.1);
    const tagNames = new Set(hcd.tags.map((t) => t.name));

    for (const tag of [...CORE_TAGS, ...NATIVE_SC_TAGS]) {
      expect(tagNames.has(tag)).toBe(true);
    }
  });
});
