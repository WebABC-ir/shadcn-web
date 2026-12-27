import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const SHADCN_STYLES = [
  { name: "vega", radius: "0.5rem" },
  { name: "nova", radius: "0.425rem" },
  { name: "maia", radius: "0.875rem" },
  { name: "lyra", radius: "0px" },
  { name: "mira", radius: "0.35rem" },
  { name: "luma", radius: "0.75rem" },
  { name: "sera", radius: "0.375rem" },
  { name: "rhea", radius: "0.625rem" },
] as const;

test.describe("shadcn-web playground E2E & WCAG AA", () => {
  test("passes axe-core WCAG 2.0/2.1 AA in LTR, RTL, and Dark mode", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");

    // 1. Default Light + LTR
    const ltrResults = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(ltrResults.violations).toEqual([]);

    // 2. Switch to RTL
    await page.locator("#pg-dir-toggle").click();
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    const rtlResults = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(rtlResults.violations).toEqual([]);

    // 3. Switch to Dark + RTL
    await page.locator("#pg-theme-toggle").click();
    await expect(page.locator("html")).toHaveClass(/dark/);
    const darkResults = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(darkResults.violations).toEqual([]);
  });

  test("switches all 8 official shadcn structural styles live", async ({
    page,
  }) => {
    await page.goto("/");

    for (const style of SHADCN_STYLES) {
      await page.locator("#pg-style-select").selectOption(style.name);
      await expect(page.locator("html")).toHaveAttribute(
        "data-shadcn-style",
        style.name,
      );
      await expect(page.locator("#pg-style-badge")).toHaveText(style.name);

      const radius = await page.evaluate(() =>
        getComputedStyle(document.documentElement)
          .getPropertyValue("--radius")
          .trim(),
      );
      expect(radius).toBe(style.radius);
    }
  });

  test("Tabs keyboard arrow navigation respects LTR and RTL direction", async ({
    page,
  }) => {
    await page.goto("/");

    const overviewTab = page.getByRole("tab", { name: "Overview" });
    const rtlTab = page.getByRole("tab", { name: "RTL" });
    const webmcpTab = page.getByRole("tab", { name: "WebMCP" });

    // LTR: ArrowRight moves forward from Overview -> RTL
    await overviewTab.focus();
    await page.keyboard.press("ArrowRight");
    await expect(rtlTab).toBeFocused();
    await expect(rtlTab).toHaveAttribute("aria-selected", "true");

    // Switch to RTL: ArrowLeft moves forward from RTL -> WebMCP
    await page.locator("#pg-dir-toggle").click();
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await rtlTab.focus();
    await page.keyboard.press("ArrowLeft");
    await expect(webmcpTab).toBeFocused();
    await expect(webmcpTab).toHaveAttribute("aria-selected", "true");
  });

  test("Dialog opens and dismisses via Escape key", async ({ page }) => {
    await page.goto("/");

    const trigger = page.getByRole("button", { name: "Open Dialog" });
    const dialogTitle = page.getByText("Edit Workspace");

    await expect(dialogTitle).toBeHidden();
    await trigger.click();
    await expect(dialogTitle).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(dialogTitle).toBeHidden();
  });

  test("Alert Dialog requires explicit action and closes via Cancel", async ({
    page,
  }) => {
    await page.goto("/");

    await page.getByRole("button", { name: "Revoke Token" }).click();
    const title = page.getByText("Revoke API token?");
    await expect(title).toBeVisible();

    await page.getByRole("button", { name: "Keep Token" }).click();
    await expect(title).toBeHidden();
  });

  test("Drawer, Accordion, Toast, and Command palette operate interactively", async ({
    page,
  }) => {
    await page.goto("/");

    // Bottom Drawer open & Escape close
    await page.getByRole("button", { name: "Bottom Drawer" }).click();
    const drawerTitle = page.getByText("Bottom Sheet Drawer");
    await expect(drawerTitle).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(drawerTitle).toBeHidden();

    // Accordion expand second item
    const secondTrigger = page.getByRole("button", {
      name: /Does it require React or Lit\?/,
    });
    await secondTrigger.click();
    await expect(
      page.getByText(/Zero React runtime and zero Lit overhead/),
    ).toBeVisible();

    // Toast notification
    await page.locator("#pg-toast-success").click();
    await expect(page.getByText("Build succeeded")).toBeVisible();

    // Command palette filtering
    const commandInput = page.getByRole("combobox", {
      name: "Search commands",
    });
    await commandInput.fill("Dark");
    await expect(page.getByText("Toggle Dark Theme")).toBeVisible();
  });

  test("WebMCP Agent Bridge runs snapshot(), query(), and act()", async ({
    page,
  }) => {
    await page.goto("/");

    const output = page.locator("#pg-agent-output");

    await page.locator("#pg-agent-snapshot").click();
    await expect(output).toContainText("// snapshot()");
    await expect(output).toContainText('"component"');

    await page.locator("#pg-agent-query").click();
    await expect(output).toContainText('// query({ kind: "tabs" })');

    await page.locator("#pg-agent-act").click();
    await expect(output).toContainText('"ok": true');
    await expect(page.getByRole("tab", { name: "WebMCP" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });
});
