import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("newer primitives E2E and WCAG AA", () => {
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

      // Checkbox & Switch
      const checkbox = page.getByRole("checkbox").first();
      await expect(checkbox).toBeVisible();
      await checkbox.click();
      await expect(checkbox).toHaveAttribute("aria-checked", "true");

      const switchControl = page.getByRole("switch").first();
      await expect(switchControl).toBeVisible();
      await switchControl.click();
      await expect(switchControl).toHaveAttribute("aria-checked", "true");

      // Radio
      const radios = page
        .getByRole("radiogroup", { name: "Release cadence" })
        .getByRole("radio");
      await expect(radios).toHaveCount(2);
      await radios.nth(1).click();
      await expect(radios.nth(1)).toHaveAttribute("aria-checked", "true");

      // Tooltip (hover + Escape dismiss)
      const tooltipTrigger = page
        .getByRole("button", { name: /tooltip/i })
        .first();
      await expect(tooltipTrigger).toBeVisible();
      await tooltipTrigger.hover();
      await expect(page.getByRole("tooltip").first()).toBeVisible();
      await page.keyboard.press("Escape");

      // Menu
      const menuTrigger = page
        .getByRole("button", { name: /menu|actions/i })
        .first();
      await expect(menuTrigger).toBeVisible();
      await menuTrigger.click();
      await expect(page.getByRole("menu").first()).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(page.getByRole("menu").first()).toBeHidden();

      // Carousel next/prev controls
      const nextSlide = page
        .getByRole("button", { name: /next slide|next/i })
        .first();
      await expect(nextSlide).toBeVisible();
      await nextSlide.click();
      await expect(
        page.getByText("Slide 2: Logical RTL Styling"),
      ).toBeVisible();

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
