import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("Motion, Feedback, and Data Micro-Primitives E2E and WCAG AA", () => {
  for (const dir of ["ltr", "rtl"] as const) {
    test(`blur-up-image, hold-to-confirm, expanding-search, hide-on-scroll, spark-bars, segment-meter, live-activity, and icon-morph pass in ${dir.toUpperCase()} light and dark`, async ({
      page,
    }) => {
      await page.goto("/");

      if (dir === "rtl") {
        await page.locator("#pg-dir-toggle").click();
        await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
      }

      const section = page.locator("#pg-motion-primitives");
      await expect(section).toBeVisible();

      // 1. Blur-Up Image marks data-loaded once decoded
      await expect(page.locator("#pg-blur-up-image")).toHaveAttribute(
        "data-loaded",
        "",
      );

      // 2. Hold to Confirm completes after holding past duration (150ms)
      const holdBtn = page.locator("#pg-hold-confirm button");
      await holdBtn.focus();
      await page.keyboard.down("Space");
      await expect(page.locator("#pg-hold-status")).toHaveText(
        "Purge confirmed",
      );
      await page.keyboard.up("Space");

      // 3. Icon Morph toggles aria-pressed and data-pressed
      const iconMorph = page.locator("#pg-icon-morph");
      await iconMorph.locator("button").click();
      await expect(iconMorph).toHaveAttribute("data-pressed", "");
      await expect(iconMorph.locator("button")).toHaveAttribute(
        "aria-pressed",
        "true",
      );
      await expect(page.locator("#pg-icon-morph-status")).toHaveText("Active");

      // 4. Expanding Search opens, filters, and closes on Escape
      const search = page.locator("#pg-expanding-search");
      await search.locator("[data-search-toggle]").click();
      const searchInput = search.locator("[data-search-input]");
      await expect(searchInput).toBeVisible();
      await searchInput.fill("spark");
      await expect(page.locator("#pg-expanding-search-status")).toHaveText(
        "Query: spark",
      );
      await page.keyboard.press("Escape");
      await expect(search.locator("[data-search-panel]")).toBeHidden();

      // 5. Live Activity expands detail panel
      const activity = page.locator("#pg-live-activity");
      await activity.locator("[data-activity-toggle]").click();
      await expect(activity.locator("[data-activity-panel]")).toBeVisible();

      // 6. Spark Bars & Segment Meter render expected bars and filled cells
      await expect(page.locator("#pg-spark-bars [data-spark-bar]")).toHaveCount(
        7,
      );
      await expect(
        page.locator("#pg-segment-meter [data-segment]"),
      ).toHaveCount(10);
      await expect(
        page.locator("#pg-segment-meter [data-segment][data-filled]"),
      ).toHaveCount(8);
      await expect(page.locator("#pg-segment-meter")).toHaveAttribute(
        "data-tone",
        "warning",
      );

      // 7. Hide on Scroll hides on downward scroll and reveals on upward scroll
      const scrollBox = page.locator("#pg-hide-scroll-box");
      await scrollBox.evaluate((el) => {
        el.scrollTop = 60;
        el.dispatchEvent(new Event("scroll"));
      });
      await expect(page.locator("#pg-hide-on-scroll")).toHaveAttribute(
        "data-hidden",
        "",
      );
      await scrollBox.evaluate((el) => {
        el.scrollTop = 0;
        el.dispatchEvent(new Event("scroll"));
      });
      await expect(page.locator("#pg-hide-on-scroll")).not.toHaveAttribute(
        "data-hidden",
        "",
      );

      // Axe-core WCAG 2.0/2.1 AA audit in Light mode
      const lightScan = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(lightScan.violations).toEqual([]);

      // Switch to Dark mode, let 150ms button transition settle, and re-audit
      await page.locator("#pg-theme-toggle").click();
      await expect(page.locator("html")).toHaveClass(/dark/);
      await page.waitForTimeout(220);
      const darkScan = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(darkScan.violations).toEqual([]);
    });
  }
});
