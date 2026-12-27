import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("zero-JS CSS/HTML foundations E2E and WCAG AA", () => {
  for (const dir of ["ltr", "rtl"] as const) {
    test(`all 12 foundations render and pass axe-core in ${dir.toUpperCase()} light and dark`, async ({
      page,
    }) => {
      await page.goto("/");

      if (dir === "rtl") {
        await page.locator("#pg-dir-toggle").click();
        await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
      }

      const section = page.locator("#pg-foundations");
      await expect(section).toBeVisible();

      // Verify key semantic landmarks and structures render
      await expect(section.locator(".sc-alert")).toHaveCount(2);
      await expect(section.locator(".sc-badge")).toHaveCount(4);
      await expect(
        section.getByRole("navigation", { name: "Breadcrumb" }),
      ).toBeVisible();
      await expect(
        section.getByRole("group", { name: "View mode" }),
      ).toBeVisible();
      await expect(section.locator(".sc-card")).toBeVisible();
      await expect(section.locator(".sc-empty-state")).toBeVisible();
      await expect(section.locator(".sc-kbd")).toHaveCount(2);
      await expect(section.locator(".sc-skeleton")).toHaveCount(3);
      await expect(
        section.getByRole("status", { name: "Loading registry" }),
      ).toBeVisible();
      await expect(section.locator(".sc-steps-item")).toHaveCount(3);
      await expect(section.locator(".sc-blockquote")).toBeVisible();
      await expect(section.locator(".sc-code-block")).toBeVisible();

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
