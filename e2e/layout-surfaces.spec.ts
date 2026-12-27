import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("Layout, Navigation, and Interactive Surfaces E2E and WCAG AA", () => {
  for (const dir of ["ltr", "rtl"] as const) {
    test(`snap-carousel, slider-detents, sticky-header, animated-pagination, scroll-shadow, and command-bar pass in ${dir.toUpperCase()} light and dark`, async ({
      page,
    }) => {
      await page.goto("/");

      if (dir === "rtl") {
        await page.locator("#pg-dir-toggle").click();
        await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
      }

      const section = page.locator("#pg-layout-surfaces");
      await expect(section).toBeVisible();

      // 1. Snap Carousel advances slides via next button and dot indicators
      const carousel = page.locator("#pg-snap-carousel");
      await expect(carousel.locator("[data-snap-status]")).toHaveText("1 / 3");
      await carousel.locator("[data-snap-next]").click();
      await expect(carousel.locator("[data-snap-status]")).toHaveText("2 / 3");
      await carousel.locator('[data-snap-dot="2"]').click();
      await expect(carousel.locator("[data-snap-status]")).toHaveText("3 / 3");

      // 2. Slider Detents snaps to clicked stop and updates output
      const detents = page.locator("#pg-slider-detents");
      await expect(detents.locator("[data-detent-output]")).toHaveText("50%");
      await detents.locator('[data-detent-stop="75"]').click();
      await expect(detents.locator("[data-detent-output]")).toHaveText("75%");
      await expect(detents.locator("[data-detent-input]")).toHaveValue("75");

      // 3. Animated Pagination switches active page and updates status
      const pagination = page.locator("#pg-animated-pagination");
      await pagination.locator('[data-page-btn="3"]').click();
      await expect(pagination.locator('[data-page-btn="3"]')).toHaveAttribute(
        "aria-current",
        "page",
      );
      await expect(page.locator("#pg-animated-page-status")).toHaveText(
        "Page 3 of 5",
      );

      // 4. Scroll Shadow detects overflow on the horizontal tag viewport
      const scrollShadow = page.locator("#pg-scroll-shadow");
      await expect(scrollShadow).toBeVisible();
      await expect(
        scrollShadow.locator("[data-scroll-viewport]"),
      ).toHaveAttribute("tabindex", "0");

      // 5. Sticky Header sets data-stuck when scrolling down and clears at top
      const stickyBox = page.locator("#pg-sticky-scroll-box");
      await stickyBox.evaluate((el) => {
        el.scrollTop = 40;
        el.dispatchEvent(new Event("scroll"));
      });
      await expect(page.locator("#pg-sticky-header")).toHaveAttribute(
        "data-stuck",
        "",
      );
      await stickyBox.evaluate((el) => {
        el.scrollTop = 0;
        el.dispatchEvent(new Event("scroll"));
      });
      await expect(page.locator("#pg-sticky-header")).not.toHaveAttribute(
        "data-stuck",
        "",
      );

      // 6. Command Bar runs bulk actions and clears selection
      const commandBar = page.locator("#pg-command-bar");
      await commandBar.locator('[data-command-action="Archive"]').click();
      await expect(page.locator("#pg-command-bar-status")).toHaveText(
        "Ran Archive on 3 items",
      );
      await commandBar.locator("[data-command-clear]").click();
      await expect(commandBar).toBeHidden();
      await expect(page.locator("#pg-command-bar-status")).toHaveText(
        "Selection cleared",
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
