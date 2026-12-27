import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("color-picker, image-cropper, label, timeline, token-input, tree, trigger-menu, and waterfall E2E and WCAG AA", () => {
  for (const dir of ["ltr", "rtl"] as const) {
    test(`interactive states and axe-core pass in ${dir.toUpperCase()} light and dark`, async ({
      page,
    }) => {
      await page.goto("/");

      if (dir === "rtl") {
        await page.locator("#pg-dir-toggle").click();
        await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
      }

      // 1. Color Picker: update hex value via input
      const hexInput = page.locator("#pg-color-picker input");
      await hexInput.fill("#22c55e");
      await hexInput.press("Enter");
      await expect(page.locator("#pg-color-status")).toHaveText("#22c55e");

      // 2. Image Cropper: image loaded and Rotate 90° works
      const cropper = page.locator("#pg-cropper");
      await expect(cropper).not.toHaveAttribute("data-loading", "");
      await cropper.getByRole("button", { name: "Rotate 90°" }).click();

      // 3. Label: clicking Registry Channel label focuses the radio group
      await page.getByText("Registry Channel").click();
      await expect(
        page
          .getByRole("radiogroup", { name: "Registry Channel" })
          .getByRole("radio", { name: "Stable" }),
      ).toBeFocused();

      // 4. Timeline: renders list items
      expect(await page.locator("#pg-timeline ui-timeline-item").count()).toBe(
        2,
      );

      // 5. Tree: expand registry/ui, select dialog.ts, verify status, then collapse
      const registryBranch = page
        .locator("#pg-tree")
        .getByRole("treeitem", { name: "registry/ui" });
      const registryLabel = page.locator(
        '#pg-tree ui-tree-item[value="registry"] > ui-tree-item-label',
      );
      await registryLabel.click();
      await expect(registryBranch).toHaveAttribute("aria-expanded", "true");
      await page
        .locator("#pg-tree")
        .getByRole("treeitem", { name: "dialog.ts" })
        .click();
      await expect(page.locator("#pg-tree-status")).toHaveText(
        "Selected: registry/ui/dialog.ts",
      );
      await registryLabel.click();
      await expect(registryBranch).toHaveAttribute("aria-expanded", "false");

      // 6. Trigger Menu: type @Ada in Commit Note textarea and insert via Enter
      const triggerTextarea = page.locator("#pg-trigger-textarea");
      await triggerTextarea.click();
      await triggerTextarea.pressSequentially("@Ada");
      await expect(
        page.locator("#pg-trigger-menu ui-trigger-menu-content"),
      ).toBeVisible();
      await page.keyboard.press("Enter");
      await expect(page.locator("#pg-trigger-status")).toHaveText(
        "Inserted: Ada Lovelace",
      );

      // 7. Token Input: verify editable surface is present
      await expect(
        page.locator("#pg-token-input ui-token-input-editor"),
      ).toBeVisible();

      // 8. Waterfall: renders treegrid with 4 asset rows
      expect(await page.locator("#pg-waterfall ui-waterfall-row").count()).toBe(
        4,
      );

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
