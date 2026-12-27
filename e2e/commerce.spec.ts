import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("Commerce Kit widgets E2E and WCAG AA", () => {
  for (const dir of ["ltr", "rtl"] as const) {
    test(`swatches, mini-cart, quick-view, product-gallery, sticky-atc, and filter-bar pass in ${dir.toUpperCase()} light and dark`, async ({
      page,
    }) => {
      await page.goto("/");

      if (dir === "rtl") {
        await page.locator("#pg-dir-toggle").click();
        await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
      }

      const section = page.locator("#pg-commerce");
      await expect(section).toBeVisible();

      // 1. Swatches: select Cobalt and verify output + aria-checked
      const swatches = page.locator("#pg-swatches");
      const cobaltBtn = swatches.getByRole("radio", { name: "Cobalt" });
      await cobaltBtn.click();
      await expect(cobaltBtn).toHaveAttribute("aria-checked", "true");
      await expect(swatches.locator("[data-swatch-output]")).toHaveText(
        "Cobalt",
      );

      // 2. Mini Cart: increment first item and verify count + subtotal update
      const miniCart = page.locator("#pg-mini-cart");
      await expect(miniCart.locator("[data-cart-count]")).toHaveText("3");
      await expect(miniCart.locator("[data-cart-subtotal]")).toHaveText(
        "$99.00",
      );
      await miniCart
        .getByRole("button", { name: "Increase Ceramic Pour-Over quantity" })
        .click();
      await expect(miniCart.locator("[data-cart-count]")).toHaveText("4");
      await expect(miniCart.locator("[data-cart-subtotal]")).toHaveText(
        "$148.00",
      );

      // 3. Product Gallery: switch to Side thumbnail and verify caption + aria-pressed
      const gallery = page.locator("#pg-product-gallery");
      const sideThumb = gallery.getByRole("button", { name: "Side" });
      await sideThumb.click();
      await expect(sideThumb).toHaveAttribute("aria-pressed", "true");
      await expect(gallery.locator("[data-gallery-caption]")).toHaveText(
        "Side profile of pour-over brewer",
      );

      // 4. Quick View: open dialog, verify populated title/price, and close via button
      const quickView = page.locator("#pg-quick-view");
      await quickView
        .getByRole("button", { name: "Quick View Product" })
        .click();
      const qvDialog = quickView.locator("dialog");
      await expect(qvDialog).toBeVisible();
      await expect(qvDialog.locator("[data-qv-title]")).toHaveText(
        "Ceramic Pour-Over Set",
      );
      await expect(qvDialog.locator("[data-qv-price]")).toHaveText("$49.00");
      await qvDialog.getByRole("button", { name: "Close" }).click();
      await expect(qvDialog).toBeHidden();

      // 5. Sticky Add-to-Cart: click Add to cart and verify status readout
      const stickyAtc = page.locator("#pg-sticky-atc");
      await stickyAtc.getByRole("button", { name: "Add to cart" }).click();
      await expect(page.locator("#pg-sticky-atc-status")).toHaveText(
        "Added SW-POUROVER-01",
      );

      // 6. Filter Bar: filter by Bundle, then Reset
      const filterBar = page.locator("#pg-filter-bar");
      await expect(filterBar.locator("[data-filter-count]")).toHaveText(
        "3 of 3 shown",
      );
      const bundleChip = filterBar.getByRole("button", { name: "Bundle" });
      await bundleChip.click();
      await expect(bundleChip).toHaveAttribute("aria-pressed", "true");
      await expect(filterBar.locator("[data-filter-count]")).toHaveText(
        "2 of 3 shown",
      );
      await filterBar.getByRole("button", { name: "Reset" }).click();
      await expect(filterBar.locator("[data-filter-count]")).toHaveText(
        "3 of 3 shown",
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
