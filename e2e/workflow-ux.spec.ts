import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("Workflow, Forms & Content UX widgets E2E and WCAG AA", () => {
  for (const dir of ["ltr", "rtl"] as const) {
    test(`stepper, marquee, code-tabs, floating-label, password-strength, and scroll-spy pass in ${dir.toUpperCase()} light and dark`, async ({
      page,
    }) => {
      await page.goto("/");

      if (dir === "rtl") {
        await page.locator("#pg-dir-toggle").click();
        await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
      }

      const section = page.locator("#pg-workflow-ux");
      await expect(section).toBeVisible();

      // 1. Stepper: advance from Step 1 to Step 2 and verify active panel & aria-current
      const stepper = page.locator("#pg-stepper");
      await expect(stepper.locator('[data-step-panel="1"]')).toBeVisible();
      await stepper.getByRole("button", { name: "Next" }).click();
      await expect(stepper.locator('[data-step-panel="2"]')).toBeVisible();
      await expect(stepper.locator('[data-step-trigger="2"]')).toHaveAttribute(
        "aria-current",
        "step",
      );

      // 2. Code Tabs: switch from bun to pnpm and verify panel visibility
      const codeTabs = page.locator("#pg-code-tabs");
      const pnpmTab = codeTabs.getByRole("tab", { name: "pnpm" });
      await pnpmTab.click();
      await expect(pnpmTab).toHaveAttribute("aria-selected", "true");
      await expect(codeTabs.locator('[data-code-panel="pnpm"]')).toBeVisible();

      // 3. Floating Label: fill email and verify data-filled attribute
      const floating = page.locator("#pg-floating-label");
      await page.locator("#pg-floating-email").fill("team@shadcn-web.dev");
      await expect(floating).toHaveAttribute("data-filled", "");

      // 4. Password Strength: enter strong password and verify meter score 4 + Strong label
      const strength = page.locator("#pg-password-strength");
      await page.locator("#pg-strength-input").fill("ShadcnWeb!2026");
      await expect(strength.locator("[data-strength-label]")).toHaveText(
        "Strong",
      );
      await expect(strength.locator('[role="meter"]')).toHaveAttribute(
        "aria-valuenow",
        "4",
      );

      // 5. Marquee: toggle Pause/Play button and verify data-paused attribute
      const marquee = page.locator("#pg-marquee");
      const marqueeToggle = marquee.locator("[data-marquee-toggle]");
      const wasPaused =
        (await marqueeToggle.getAttribute("aria-pressed")) === "true";
      await marqueeToggle.click();
      await expect(marqueeToggle).toHaveAttribute(
        "aria-pressed",
        String(!wasPaused),
      );

      // 6. Scroll Spy: click Commerce link and verify aria-current="location"
      const spy = page.locator("#pg-scroll-spy");
      const commerceLink = spy.getByRole("link", { name: "Commerce" });
      await commerceLink.click();
      await expect(commerceLink).toHaveAttribute("aria-current", "location");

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
