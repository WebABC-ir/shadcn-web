import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("navigation, media, scroll, and feed widgets E2E and WCAG AA", () => {
  for (const dir of ["ltr", "rtl"] as const) {
    test(`lightbox, toc, countdown, counter, back-to-top, reading-progress, sidebar, and infinite-scroll pass in ${dir.toUpperCase()} light and dark`, async ({
      page,
    }) => {
      await page.goto("/");

      if (dir === "rtl") {
        await page.locator("#pg-dir-toggle").click();
        await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
      }

      const section = page.locator("#pg-media-scroll-widgets");
      await expect(section).toBeVisible();

      // 1. Lightbox: open slide 1, navigate to slide 2, and close via Escape
      const lightbox = page.locator("#pg-lightbox");
      await lightbox.getByRole("button", { name: "Preview Slide 1" }).click();
      await expect(lightbox.locator("dialog")).toBeVisible();
      await expect(lightbox.locator("[data-lightbox-counter]")).toHaveText(
        "1 / 2",
      );
      await lightbox.getByRole("button", { name: "Next image" }).click();
      await expect(lightbox.locator("[data-lightbox-counter]")).toHaveText(
        "2 / 2",
      );
      await page.keyboard.press("Escape");
      await expect(lightbox.locator("dialog")).toBeHidden();

      // 2. Table of Contents: clicking link marks it active with aria-current="location"
      const toc = page.locator("#pg-toc");
      const secondLink = toc.getByRole("link", { name: "Foundations" });
      await secondLink.click();
      await expect(secondLink).toHaveAttribute("aria-current", "location");

      // 3. Countdown & Counter: render live numeric slots
      await expect(page.locator("#pg-countdown [data-hours]")).toHaveText(
        /^\d{2}$/,
      );
      await expect(page.locator("#pg-counter")).toContainText("111+");

      // 4. Reading Progress & Back to Top: expose progressbar role and visible control
      await expect(page.locator("#pg-reading-progress")).toHaveAttribute(
        "role",
        "progressbar",
      );
      await expect(
        page.locator("#pg-back-to-top").getByRole("button"),
      ).toBeVisible();

      // 5. Sidebar: toggle collapsed state and aria-expanded
      const sidebar = page.locator("#pg-sidebar");
      const sidebarToggle = sidebar.locator("[data-sidebar-toggle]");
      await expect(sidebarToggle).toHaveAttribute("aria-expanded", "true");
      await sidebarToggle.click();
      await expect(sidebar).toHaveAttribute("data-collapsed", "");
      await expect(sidebarToggle).toHaveAttribute("aria-expanded", "false");

      // 6. Infinite Scroll: clicking Load more appends a new item
      const feed = page.locator("#pg-infinite-scroll");
      await expect(feed.locator("li")).toHaveCount(2);
      await feed.getByRole("button", { name: "Load more" }).click();
      await expect(feed.locator("li")).toHaveCount(3);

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
