import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("number-input, otp-input, password-input, rating, segmented-control, and menubar E2E and WCAG AA", () => {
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

      // Number Input increment & decrement
      const quantityInput = page.getByRole("textbox", { name: "Quantity" });
      await expect(quantityInput).toHaveValue("3");
      await page.getByRole("button", { name: "Increase quantity" }).click();
      await expect(quantityInput).toHaveValue("4");
      await page.getByRole("button", { name: "Decrease quantity" }).click();
      await expect(quantityInput).toHaveValue("3");

      // OTP Input digits
      const otpInput = page.getByRole("textbox", { name: "Verification code" });
      await otpInput.fill("482910");
      await expect(otpInput).toHaveValue("482910");

      // Password Input visibility toggle
      const passwordControl = page.locator("#pg-password-control");
      await expect(passwordControl).toHaveAttribute("type", "password");
      const toggleBtn = page.locator(
        "#pg-password ui-password-input-toggle button",
      );
      await toggleBtn.click();
      await expect(passwordControl).toHaveAttribute("type", "text");
      await toggleBtn.click();
      await expect(passwordControl).toHaveAttribute("type", "password");

      // Rating selection
      const ratingGroup = page.getByRole("radiogroup", {
        name: "Registry rating",
      });
      await expect(ratingGroup).toBeVisible();
      await ratingGroup.getByRole("radio").nth(4).click();
      await expect(page.locator("#pg-rating-status")).toHaveText(
        "Rating: 5 / 5",
      );

      // Segmented Control selection
      const segmented = page.getByRole("radiogroup", {
        name: "Output format",
      });
      await segmented.getByRole("radio", { name: "Standalone" }).click();
      await expect(page.locator("#pg-segmented-status")).toHaveText(
        "Mode: standalone",
      );

      // Menubar open & select item
      const menubar = page.getByRole("menubar", { name: "Workspace menubar" });
      await expect(menubar).toBeVisible();
      await menubar.getByRole("menuitem", { name: "File" }).click();
      const exportItem = page.getByRole("menuitem", { name: "Export CSS" });
      await expect(exportItem).toBeVisible();
      await exportItem.click();
      await expect(page.locator("#pg-menubar-status")).toHaveText(
        "Command: Export CSS",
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
