import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("Micro-UI and Action Control widgets E2E and WCAG AA", () => {
  for (const dir of ["ltr", "rtl"] as const) {
    test(`inline-edit, confirm-button, loading-button, split-button, new-items-pill, and reorder-list pass in ${dir.toUpperCase()} light and dark`, async ({
      page,
    }) => {
      await page.goto("/");

      if (dir === "rtl") {
        await page.locator("#pg-dir-toggle").click();
        await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
      }

      const section = page.locator("#pg-micro-ui");
      await expect(section).toBeVisible();

      // 1. Inline Edit: activate editor, update value, and save
      const inlineEdit = page.locator("#pg-inline-edit");
      await inlineEdit.locator("[data-inline-display]").click();
      const inlineInput = inlineEdit.locator("[data-inline-input]");
      await expect(inlineInput).toBeVisible();
      await inlineInput.fill("Q1 Launch Plan");
      await inlineEdit.locator("[data-inline-save]").click();
      await expect(inlineEdit.locator("[data-inline-display]")).toHaveText(
        "Q1 Launch Plan",
      );

      // 2. Confirm Button: first click arms confirmation, second click confirms
      const confirmBtn = page.locator("#pg-confirm-btn");
      const confirmTrigger = confirmBtn.locator("button");
      await confirmTrigger.click();
      await expect(confirmBtn).toHaveAttribute("data-confirming", "");
      await expect(confirmTrigger).toHaveText("Confirm delete?");
      await confirmTrigger.click();
      await expect(page.locator("#pg-confirm-btn-status")).toHaveText(
        "Confirmed",
      );

      // 3. Loading Button: enters busy state and auto-resets
      const loadingBtn = page.locator("#pg-loading-btn");
      const loadingTrigger = loadingBtn.locator("button");
      await loadingTrigger.click();
      await expect(loadingTrigger).toHaveAttribute("aria-busy", "true");
      await expect(loadingTrigger).toHaveAttribute("aria-busy", "false");

      // 4. Split Button: open menu and trigger secondary action
      const splitBtn = page.locator("#pg-split-btn");
      await splitBtn.locator("[data-split-toggle]").click();
      await expect(splitBtn.locator("[data-split-menu]")).toBeVisible();
      await splitBtn.locator('[data-split-item="Save Draft"]').click();
      await expect(page.locator("#pg-split-status")).toHaveText(
        "Action: Save Draft",
      );

      // 5. New Items Pill: clicking reveals updates and hides pill
      const pill = page.locator("#pg-new-items-pill");
      await expect(pill.locator("[data-pill-label]")).toHaveText(
        "3 new updates",
      );
      await pill.locator("button").click();
      await expect(page.locator("#pg-pill-status")).toHaveText(
        "Revealed 3 updates",
      );
      await expect(pill).toHaveAttribute("hidden", "");

      // 6. Reorder List: moving first item down swaps DOM order
      const reorderList = page.locator("#pg-reorder-list");
      const firstItem = reorderList.locator("[data-reorder-item]").first();
      await expect(firstItem).toHaveAttribute("data-reorder-item", "tokens");
      await firstItem.locator("[data-move-down]").click();
      await expect(
        reorderList.locator("[data-reorder-item]").first(),
      ).toHaveAttribute("data-reorder-item", "primitives");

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
