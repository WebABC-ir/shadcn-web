import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("autocomplete, date-input, time-input, file-input, listbox, and resizable E2E and WCAG AA", () => {
  for (const dir of ["ltr", "rtl"] as const) {
    test(`interactive states and axe-core pass in ${dir.toUpperCase()} light and dark`, async ({
      page,
    }) => {
      await page.goto("/");

      if (dir === "rtl") {
        await page.locator("#pg-dir-toggle").click();
        await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
      }

      // 1. Autocomplete: type to filter and select Astro
      const autocompleteInput = page.locator("#pg-autocomplete input");
      await autocompleteInput.click();
      await autocompleteInput.fill("Ast");
      const astroOption = page
        .locator("#pg-autocomplete")
        .getByRole("option", { name: "Astro" });
      await expect(astroOption).toBeVisible();
      await astroOption.click();
      await expect(page.locator("#pg-autocomplete-status")).toHaveText(
        "Matched: Astro",
      );

      // 2. Date Input: verify segments render and increment via ArrowUp
      const dateSegments = page.locator("#pg-date-input ui-date-input-segment");
      expect(await dateSegments.count()).toBeGreaterThanOrEqual(3);
      await page
        .locator("#pg-date-input")
        .getByRole("spinbutton")
        .first()
        .click();
      await page.keyboard.press("ArrowUp");
      await expect(page.locator("#pg-datetime-status")).not.toHaveText(
        "2026-11-02 · 09:30",
      );

      // 3. Time Input: verify segments render and increment via ArrowUp
      const timeSegments = page.locator("#pg-time-input ui-time-input-segment");
      expect(await timeSegments.count()).toBeGreaterThanOrEqual(2);
      const beforeTime = await page
        .locator("#pg-datetime-status")
        .textContent();
      await page
        .locator("#pg-time-input")
        .getByRole("spinbutton")
        .first()
        .click();
      await page.keyboard.press("ArrowUp");
      await expect(page.locator("#pg-datetime-status")).not.toHaveText(
        beforeTime ?? "",
      );

      // 4. File Input: attach a synthetic file via the internal file input and remove it
      const nativeFileInput = page.locator('#pg-file-input input[type="file"]');
      await nativeFileInput.setInputFiles({
        name: "registry.json",
        mimeType: "application/json",
        buffer: Buffer.from('{"name":"shadcn-web"}'),
      });
      await expect(page.locator("#pg-file-input")).toContainText(
        "registry.json",
      );
      await page
        .locator("#pg-file-input")
        .getByRole("button", { name: "Remove file" })
        .click();
      await expect(page.locator("#pg-file-input")).not.toContainText(
        "registry.json",
      );

      // 5. Listbox: select Sera option and verify status updates
      const listbox = page.locator("#pg-listbox");
      await listbox.getByRole("option", { name: /Sera/ }).click();
      await expect(page.locator("#pg-listbox-status")).toHaveText(
        "Selected: sera",
      );

      // 6. Resizable: resize panels with keyboard arrow key on separator handle
      const resizeHandle = page.getByRole("separator", {
        name: "Resize workspace panels",
      });
      await resizeHandle.focus();
      await page.keyboard.press(dir === "rtl" ? "ArrowLeft" : "ArrowRight");
      await expect(page.locator("#pg-resizable-status")).not.toHaveText(
        "Layout: 35% / 65%",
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
