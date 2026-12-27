import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("interactive Light DOM widgets E2E and WCAG AA", () => {
  for (const dir of ["ltr", "rtl"] as const) {
    test(`copy-button, before-after, announcement-bar, show-more, pricing-toggle, and data-table pass in ${dir.toUpperCase()} light and dark`, async ({
      page,
    }) => {
      await page.goto("/");

      if (dir === "rtl") {
        await page.locator("#pg-dir-toggle").click();
        await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
      }

      const section = page.locator("#pg-widgets");
      await expect(section).toBeVisible();

      // 1. Copy Button: clicking updates text to Copied and sets data-copied
      const copyHost = page.locator("#pg-copy-button");
      await copyHost.getByRole("button").click();
      await expect(copyHost).toHaveAttribute("data-copied", "");
      await expect(copyHost.getByRole("button")).toHaveText("Copied");

      // 2. Before/After: keyboard ArrowRight / ArrowLeft moves slider position
      const slider = page
        .locator("#pg-before-after")
        .getByRole("slider", { name: "Comparison position" });
      await expect(slider).toHaveAttribute("aria-valuenow", "50");
      await slider.focus();
      await page.keyboard.press(dir === "rtl" ? "ArrowLeft" : "ArrowRight");
      await expect(slider).toHaveAttribute("aria-valuenow", "55");

      // 3. Announcement Bar: clicking dismiss hides banner
      const announcement = page.locator("#pg-announcement");
      await expect(announcement).toBeVisible();
      await announcement
        .getByRole("button", { name: "Dismiss announcement" })
        .click();
      await expect(announcement).toBeHidden();

      // 4. Show More: toggling updates aria-expanded and label
      const showMore = page.locator("#pg-show-more");
      const showMoreBtn = showMore.locator("[data-toggle]");
      await expect(showMoreBtn).toHaveAttribute("aria-expanded", "false");
      await showMoreBtn.click();
      await expect(showMoreBtn).toHaveAttribute("aria-expanded", "true");
      await expect(showMoreBtn).toHaveText("Show less");

      // 5. Pricing Toggle: switching to yearly updates price readout
      const pricing = page.locator("#pg-pricing-toggle");
      await expect(pricing.locator("#pg-pro-price")).toHaveText("$19/mo");
      await pricing.getByRole("button", { name: "Yearly" }).click();
      await expect(pricing.locator("#pg-pro-price")).toHaveText("$15/mo");

      // 6. Data Table: sorting by Size and filtering by text
      const table = page.locator("#pg-data-table");
      await table.locator('th[data-sort="number"]').click();
      await expect(table.locator('th[data-sort="number"]')).toHaveAttribute(
        "aria-sort",
        "ascending",
      );
      await table.locator("input[data-filter]").fill("Dialog");
      await expect(table.locator("tbody tr:not([hidden])")).toHaveCount(1);

      // Axe-core WCAG 2.0/2.1 AA audit in Light mode
      const lightScan = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(lightScan.violations).toEqual([]);

      // Switch to Dark mode, settle computed styles, and re-audit
      await page.locator("#pg-theme-toggle").click();
      await expect(page.locator("html")).toHaveClass(/dark/);
      await page.evaluate(
        () =>
          new Promise<void>((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
          ),
      );
      const darkScan = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(darkScan.violations).toEqual([]);
    });
  }
});
