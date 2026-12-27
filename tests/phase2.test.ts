import { describe, expect, test } from "bun:test";
import fs from "node:fs";
import path from "node:path";
import { accordionClasses } from "../registry/ui/accordion";
import { alertDialogClasses } from "../registry/ui/alert-dialog";
import { commandClasses } from "../registry/ui/command";
import { calendarClasses, datePickerClasses } from "../registry/ui/date-picker";
import { drawerClasses, drawerContentVariants } from "../registry/ui/drawer";
import { navigationMenuClasses } from "../registry/ui/navigation-menu";
import { selectClasses } from "../registry/ui/select";
import { sliderClasses } from "../registry/ui/slider";
import { toastClasses, toastVariants } from "../registry/ui/toast";
import {
  toggleGroupClasses,
  toggleVariants,
} from "../registry/ui/toggle-group";

describe("Phase 2 component variants & class presets", () => {
  test("drawerContentVariants resolves side variants and caller overrides", () => {
    expect(drawerContentVariants()).toContain("rounded-t-2xl");
    expect(drawerContentVariants({ side: "start" })).toContain("rounded-e-2xl");
    expect(drawerContentVariants({ side: "end", className: "p-8" })).toContain(
      "p-8",
    );
    expect(
      drawerContentVariants({ side: "end", className: "p-8" }),
    ).not.toContain("p-6");
  });

  test("toastVariants resolves error and default variants", () => {
    expect(toastVariants()).toContain("bg-background");
    expect(toastVariants({ type: "error" })).toContain("bg-destructive");
    expect(toastClasses.region).toContain("data-[align=end]:end-0");
  });

  test("toggleVariants resolves variant and size combinations", () => {
    expect(toggleVariants()).toContain("h-9");
    expect(toggleVariants({ variant: "outline", size: "sm" })).toContain(
      "border-input",
    );
    expect(toggleVariants({ variant: "outline", size: "sm" })).toContain("h-8");
    expect(toggleGroupClasses.root).toContain("data-[orientation=vertical]");
  });

  test("Phase 2 class preset exports are populated and RTL-aware", () => {
    expect(alertDialogClasses.content).toContain("start-1/2");
    expect(drawerClasses.handle).toContain("rounded-full");
    expect(selectClasses.itemIndicator).toContain("end-2");
    expect(accordionClasses.panel).toContain("--accordion-panel-height");
    expect(navigationMenuClasses.viewport).toContain("--viewport-width");
    expect(datePickerClasses.content).toContain("bg-popover");
    expect(calendarClasses.day).toContain("data-[selected]");
    expect(sliderClasses.thumb).toContain("has-[:focus-visible]");
    expect(commandClasses.shortcut).toContain("ms-auto");
  });

  test("standalone components.css avoids physical left/right spacing properties", () => {
    const cssPath = path.resolve(
      import.meta.dir,
      "../registry/styles/components.css",
    );
    const css = fs.readFileSync(cssPath, "utf8");
    expect(css).not.toMatch(/\b(margin|padding)-(left|right)\s*:/);
    expect(css).not.toMatch(/\btext-align\s*:\s*(left|right)\b/);
  });
});
