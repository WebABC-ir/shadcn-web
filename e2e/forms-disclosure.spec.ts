import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("forms, disclosure, progress, and separator E2E and WCAG AA", () => {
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

      // Field + Input Group + Clear button
      const domainInput = page.locator("#pg-domain-input");
      await expect(domainInput).toHaveValue("shadcn-web.dev");
      const clearBtn = page.getByRole("button", {
        name: "Clear registry domain",
      });
      await expect(clearBtn).toBeVisible();
      await clearBtn.click();
      await expect(domainInput).toHaveValue("");
      await domainInput.fill("registry.example.dev");
      await expect(domainInput).toHaveValue("registry.example.dev");

      // Field + Auto-resize Textarea counter
      const notesTextarea = page.locator("#pg-textarea textarea");
      await notesTextarea.fill("Zero-React Light DOM release.");
      await expect(page.locator("#pg-textarea-count")).toHaveText(
        "29 / 160 characters",
      );

      // Collapsible open & close
      const collapsibleTrigger = page.getByRole("button", {
        name: "Registry Bundle Breakdown",
      });
      await expect(collapsibleTrigger).toHaveAttribute(
        "aria-expanded",
        "false",
      );
      await collapsibleTrigger.click();
      await expect(collapsibleTrigger).toHaveAttribute("aria-expanded", "true");
      await expect(page.getByText("Static HTML ships 0 KB JS.")).toBeVisible();
      await collapsibleTrigger.press("Enter");
      await expect(collapsibleTrigger).toHaveAttribute(
        "aria-expanded",
        "false",
      );

      // Progress bar value updates
      const progressBar = page.getByRole("progressbar", {
        name: "Registry Migration",
      });
      await expect(progressBar).toHaveAttribute("aria-valuenow", "60");
      await page.getByRole("button", { name: "Advance +20%" }).click();
      await expect(progressBar).toHaveAttribute("aria-valuenow", "80");
      await page.getByRole("button", { name: "Reset Progress" }).click();
      await expect(progressBar).toHaveAttribute("aria-valuenow", "20");

      // Separator roles (horizontal + vertical)
      const separators = page.getByRole("separator");
      expect(await separators.count()).toBeGreaterThanOrEqual(3);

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
