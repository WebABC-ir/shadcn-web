import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("avatar, hover-card, pagination, meter, scroll-area, and toolbar E2E and WCAG AA", () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
  });

  for (const dir of ["ltr", "rtl"] as const) {
    test(`interactive states and axe-core pass in ${dir.toUpperCase()} light and dark`, async ({
      page,
    }) => {
      await page.evaluate((d) => {
        document.documentElement.setAttribute("dir", d);
        document.documentElement.classList.remove("dark");
      }, dir);

      // Avatar fallback
      await expect(page.getByText("SW", { exact: true }).first()).toBeVisible();

      // Hover Card (hover + Escape)
      const hoverTrigger = page.getByRole("link", { name: "@shadcn-web" });
      await expect(hoverTrigger).toBeVisible();
      await hoverTrigger.hover();
      await expect(
        page.getByText("Zero-React Light DOM registry built on @ui-sdk/web."),
      ).toBeVisible();
      await page.keyboard.press("Escape");

      // Pagination (Next button & page state)
      const pagination = page.locator("#pg-pagination");
      const nextPageBtn = pagination.getByRole("button", { name: "Next page" });
      await expect(nextPageBtn).toBeVisible();
      await nextPageBtn.click();
      await expect(page.locator("#pg-pagination-status")).toHaveText(
        "Page 2 of 5",
      );
      await expect(
        pagination.getByRole("button", { name: "2", exact: true }),
      ).toHaveAttribute("aria-current", "page");

      // Meter role and value
      const storageMeter = page.getByRole("meter", { name: "Storage Quota" });
      await expect(storageMeter).toHaveAttribute("aria-valuenow", "68");

      // Scroll Area region
      await expect(
        page.getByRole("region", { name: "Registry Changelog" }),
      ).toBeVisible();

      // Toolbar keyboard navigation and action
      const toolbar = page.getByRole("toolbar", { name: "Quick Actions" });
      await expect(toolbar).toBeVisible();
      const firstAction = toolbar.getByRole("button", { name: "Copy" });
      await firstAction.click();
      await expect(page.locator("#pg-toolbar-output")).toHaveText(
        "Last action: Copy",
      );

      const lightScan = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(lightScan.violations).toEqual([]);

      await page.evaluate(
        () =>
          new Promise<void>((resolve) => {
            document.documentElement.classList.add("dark");
            requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
          }),
      );

      const darkScan = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(darkScan.violations).toEqual([]);
    });
  }
});
