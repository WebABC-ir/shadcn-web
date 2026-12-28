import { describe, expect, test } from "bun:test";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dir, "..");

const NON_UI_SDK_MODULES = new Set([
  "alert.ts",
  "animated-pagination.ts",
  "announcement-bar.ts",
  "back-to-top.ts",
  "badge.ts",
  "before-after.ts",
  "blockquote.ts",
  "blur-up-image.ts",
  "breadcrumbs.ts",
  "button-group.ts",
  "card.ts",
  "code-block.ts",
  "code-tabs.ts",
  "command-bar.ts",
  "theme-toggle.ts",
  "embed-lite.ts",
  "content-toggle.ts",
  "hotspot.ts",
  "typed.ts",
  "tilt.ts",
  "reveal.ts",
  "popup.ts",
  "range-slider.ts",
  "toast-trigger.ts",
  "content-slider.ts",
  "event-calendar.ts",
  "date-popover.ts",
  "sheet.ts",
  "mega-menu.ts",
  "confirm-button.ts",
  "copy-button.ts",
  "countdown.ts",
  "counter.ts",
  "data-table.ts",
  "empty-state.ts",
  "expanding-search.ts",
  "filter-bar.ts",
  "floating-label.ts",
  "hide-on-scroll.ts",
  "hold-to-confirm.ts",
  "icon-morph.ts",
  "infinite-scroll.ts",
  "inline-edit.ts",
  "kbd.ts",
  "lightbox.ts",
  "live-activity.ts",
  "loading-button.ts",
  "marquee.ts",
  "mini-cart.ts",
  "new-items-pill.ts",
  "password-strength.ts",
  "pricing-toggle.ts",
  "product-gallery.ts",
  "quick-view.ts",
  "reading-progress.ts",
  "reorder-list.ts",
  "scroll-shadow.ts",
  "scroll-spy.ts",
  "segment-meter.ts",
  "show-more.ts",
  "sidebar.ts",
  "skeleton.ts",
  "slider-detents.ts",
  "snap-carousel.ts",
  "spark-bars.ts",
  "spinner.ts",
  "split-button.ts",
  "stepper.ts",
  "steps.ts",
  "sticky-atc.ts",
  "sticky-header.ts",
  "swatches.ts",
  "toc.ts",
  "collapsible-banner.ts",
  "filter-grid.ts",
  "heat-cells.ts",
  "inline-validation.ts",
  "number-stepper.ts",
  "quota-ring.ts",
  "reaction-bar.ts",
  "segmented-control.ts",
  "skeleton-swap.ts",
  "sortable-table.ts",
  "spring-switch.ts",
  "status-tag.ts",
  "streaming-text.ts",
  "tag-input.ts",
  "task-steps.ts",
  "tooltip-group.ts",
  "wizard-steps.ts",
  "aspect-ratio.ts",
  "attachment.ts",
  "bubble.ts",
  "chart.ts",
  "checkbox-group.ts",
  "context-menu.ts",
  "direction.ts",
  "fieldset.ts",
  "form.ts",
  "input-group.ts",
  "item.ts",
  "marker.ts",
  "message-scroller.ts",
  "message.ts",
  "native-select.ts",
  "questionnaire.ts",
  "table.ts",
  "trace.ts",
]);

describe("RTL logical styles and standalone CSS", () => {
  test("registry/styles/components.css avoids physical left/right properties", () => {
    const css = fs.readFileSync(
      path.join(root, "registry", "styles", "components.css"),
      "utf8",
    );
    expect(css).not.toMatch(/\b(margin|padding)-(left|right)\s*:/);
    expect(css).not.toMatch(/\btext-align\s*:\s*(left|right)\b/);

    for (const selector of [
      ".sc-alert",
      ".sc-badge",
      ".sc-breadcrumbs-list",
      ".sc-button-group",
      ".sc-card",
      ".sc-empty-state",
      ".sc-kbd",
      ".sc-skeleton",
      ".sc-spinner",
      ".sc-steps",
      ".sc-blockquote",
      ".sc-code-block",
      ".sc-copy-button",
      ".sc-before-after",
      ".sc-announcement-bar",
      ".sc-show-more",
      ".sc-pricing-toggle",
      ".sc-data-table",
      ".sc-lightbox-dialog",
      ".sc-toc-list",
      ".sc-countdown",
      ".sc-counter",
      ".sc-back-to-top",
      ".sc-reading-progress",
      ".sc-sidebar",
      ".sc-infinite-scroll",
      ".sc-swatches",
      ".sc-mini-cart",
      ".sc-quick-view-dialog",
      ".sc-product-gallery",
      ".sc-sticky-atc",
      ".sc-filter-bar",
      ".sc-stepper",
      ".sc-marquee",
      ".sc-code-tabs",
      ".sc-floating-label",
      ".sc-password-strength",
      ".sc-scroll-spy",
      ".sc-inline-edit",
      ".sc-confirm-button",
      ".sc-split-button",
      ".sc-loading-button",
      ".sc-new-items-pill",
      ".sc-reorder-list",
      ".sc-blur-up-image",
      ".sc-hold-to-confirm",
      ".sc-expanding-search",
      ".sc-hide-on-scroll",
      ".sc-spark-bars",
      ".sc-segment-meter",
      ".sc-live-activity",
      ".sc-icon-morph",
      ".sc-snap-carousel",
      ".sc-slider-detents",
      ".sc-sticky-header",
      ".sc-animated-pagination",
      ".sc-scroll-shadow",
      ".sc-command-bar",
    ]) {
      expect(css).toContain(selector);
    }
  });

  test("all registry/ui modules use pure logical utilities and @ui-sdk/web where applicable", () => {
    const uiDir = path.join(root, "registry", "ui");
    const files = fs
      .readdirSync(uiDir)
      .filter((name) => name.endsWith(".ts"))
      .sort();

    expect(files.length).toBe(161);

    for (const file of files) {
      const source = fs.readFileSync(path.join(uiDir, file), "utf8");
      if (NON_UI_SDK_MODULES.has(file)) {
        expect(source).not.toContain("@ui-sdk/web/");
      } else {
        expect(source).toContain("@ui-sdk/web/");
      }
      expect(source).not.toMatch(/\b(pl|pr|ml|mr|left|right)-\d/);
    }
  });
});
