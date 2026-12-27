import { describe, expect, test } from "bun:test";
import { accordionClasses } from "../registry/ui/accordion";
import { alertDialogClasses } from "../registry/ui/alert-dialog";
import { autocompleteClasses } from "../registry/ui/autocomplete";
import { avatarClasses } from "../registry/ui/avatar";
import { carouselClasses } from "../registry/ui/carousel";
import { checkboxClasses } from "../registry/ui/checkbox";
import { collapsibleClasses } from "../registry/ui/collapsible";
import { colorPickerClasses } from "../registry/ui/color-picker";
import { commandClasses } from "../registry/ui/command";
import { dateInputClasses } from "../registry/ui/date-input";
import { calendarClasses, datePickerClasses } from "../registry/ui/date-picker";
import { drawerClasses, drawerContentVariants } from "../registry/ui/drawer";
import { fieldClasses } from "../registry/ui/field";
import { fileInputClasses } from "../registry/ui/file-input";
import { hoverCardClasses } from "../registry/ui/hover-card";
import { imageCropperClasses } from "../registry/ui/image-cropper";
import { inputClasses } from "../registry/ui/input";
import { labelClasses } from "../registry/ui/label";
import { listboxClasses } from "../registry/ui/listbox";
import { menuClasses } from "../registry/ui/menu";
import { menubarClasses } from "../registry/ui/menubar";
import { meterClasses } from "../registry/ui/meter";
import { navigationMenuClasses } from "../registry/ui/navigation-menu";
import { numberInputClasses } from "../registry/ui/number-input";
import { otpInputClasses } from "../registry/ui/otp-input";
import { paginationClasses } from "../registry/ui/pagination";
import { passwordInputClasses } from "../registry/ui/password-input";
import { progressClasses } from "../registry/ui/progress";
import { radioClasses } from "../registry/ui/radio";
import { ratingClasses } from "../registry/ui/rating";
import { resizableClasses } from "../registry/ui/resizable";
import { scrollAreaClasses } from "../registry/ui/scroll-area";
import { segmentedControlClasses } from "../registry/ui/segmented-control";
import { selectClasses } from "../registry/ui/select";
import { separatorClasses } from "../registry/ui/separator";
import { sliderClasses } from "../registry/ui/slider";
import { switchClasses } from "../registry/ui/switch";
import { textareaClasses } from "../registry/ui/textarea";
import { timeInputClasses } from "../registry/ui/time-input";
import { timelineClasses } from "../registry/ui/timeline";
import { toastClasses, toastVariants } from "../registry/ui/toast";
import {
  toggleGroupClasses,
  toggleVariants,
} from "../registry/ui/toggle-group";
import { tokenInputClasses } from "../registry/ui/token-input";
import { toolbarClasses } from "../registry/ui/toolbar";
import { tooltipClasses } from "../registry/ui/tooltip";
import { treeClasses } from "../registry/ui/tree";
import { triggerMenuClasses } from "../registry/ui/trigger-menu";
import { waterfallClasses } from "../registry/ui/waterfall";

describe("component variant builders", () => {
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
});

describe("component class presets", () => {
  test("overlay, navigation, date, and input presets expose RTL-aware hooks", () => {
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

  test("tooltip, form control, menu, and carousel presets expose RTL-aware hooks", () => {
    expect(tooltipClasses.shortcut).toContain("ms-2");
    expect(checkboxClasses.root).toContain("data-[checked]");
    expect(switchClasses.thumb).toContain("rtl:data-[checked]:-translate-x-4");
    expect(radioClasses.group).toContain("data-[orientation=horizontal]");
    expect(menuClasses.checkboxItem).toContain("ps-8");
    expect(menuClasses.indicator).toContain("inset-inline-start-2");
    expect(carouselClasses.indicator).toContain("data-[selected]");
  });

  test("field, input, textarea, collapsible, progress, and separator presets expose logical styling", () => {
    expect(fieldClasses.root).toContain("text-start");
    expect(fieldClasses.label).toContain("data-[invalid]:text-destructive");
    expect(inputClasses.group).toContain("has-[input:focus-visible]");
    expect(textareaClasses.control).toContain("text-start");
    expect(collapsibleClasses.panel).toContain("--collapsible-panel-height");
    expect(progressClasses.indicator).toContain("data-[indeterminate]");
    expect(separatorClasses.root).toContain("data-[orientation=vertical]");
  });

  test("avatar, hover-card, pagination, meter, scroll-area, and toolbar presets expose logical styling", () => {
    expect(avatarClasses.root).toContain("rounded-full");
    expect(hoverCardClasses.content).toContain("text-start");
    expect(paginationClasses.link).toContain("data-[current]:bg-background");
    expect(meterClasses.root).toContain("text-start");
    expect(scrollAreaClasses.scrollbar).toContain("data-[visible]:opacity-100");
    expect(toolbarClasses.input).toContain("text-start");
  });

  test("number-input, otp-input, password-input, rating, segmented-control, and menubar presets expose logical styling", () => {
    expect(numberInputClasses.decrement).toContain("border-e");
    expect(otpInputClasses.slot).toContain("first:rounded-s-md");
    expect(passwordInputClasses.control).toContain("text-start");
    expect(ratingClasses.item).toContain("data-[filled]:text-primary");
    expect(segmentedControlClasses.indicator).toContain(
      "--segmented-control-indicator-width",
    );
    expect(menubarClasses.content).toContain("text-start");
  });

  test("autocomplete, date-input, time-input, file-input, listbox, and resizable presets expose logical styling", () => {
    expect(autocompleteClasses.input).toContain("text-start");
    expect(dateInputClasses.root).toContain("tabular-nums");
    expect(timeInputClasses.root).toContain("tabular-nums");
    expect(fileInputClasses.root).toContain("text-start");
    expect(listboxClasses.indicator).toContain("ms-auto");
    expect(resizableClasses.panel).toContain("text-start");
  });

  test("color-picker, image-cropper, label, timeline, token-input, tree, trigger-menu, and waterfall presets expose logical styling", () => {
    expect(colorPickerClasses.root).toContain("text-start");
    expect(imageCropperClasses.root).toContain("text-start");
    expect(labelClasses.root).toContain("text-start");
    expect(timelineClasses.item).toContain("ps-6");
    expect(tokenInputClasses.root).toContain("text-start");
    expect(treeClasses.group).toContain("ps-4");
    expect(triggerMenuClasses.content).toContain("text-start");
    expect(waterfallClasses.rowHeader).toContain("pe-2");
  });

  test("zero-JS foundation variant builders and presets expose logical styling", async () => {
    const { alertClasses } = await import("../registry/ui/alert");
    const { badgeClasses } = await import("../registry/ui/badge");
    const { blockquotePresets } = await import("../registry/ui/blockquote");
    const { breadcrumbsPresets } = await import("../registry/ui/breadcrumbs");
    const { buttonGroupClasses } = await import("../registry/ui/button-group");
    const { cardClasses } = await import("../registry/ui/card");
    const { codeBlockPresets } = await import("../registry/ui/code-block");
    const { emptyStatePresets } = await import("../registry/ui/empty-state");
    const { kbdClasses } = await import("../registry/ui/kbd");
    const { skeletonClasses } = await import("../registry/ui/skeleton");
    const { spinnerClasses } = await import("../registry/ui/spinner");
    const { stepsClasses } = await import("../registry/ui/steps");

    expect(alertClasses({ variant: "destructive" })).toContain(
      "border-s-destructive",
    );
    expect(badgeClasses({ variant: "outline", size: "sm" })).toContain(
      "border-border",
    );
    expect(breadcrumbsPresets.nav).toContain("text-start");
    expect(buttonGroupClasses()).toContain("rounded-s-[var(--radius-control)]");
    expect(cardClasses({ variant: "interactive" })).toContain("text-start");
    expect(emptyStatePresets.root).toContain("border-dashed");
    expect(kbdClasses()).toContain("font-mono");
    expect(skeletonClasses({ shape: "circle" })).toContain(
      "motion-reduce:animate-none",
    );
    expect(spinnerClasses({ size: "lg" })).toContain("animate-spin");
    expect(stepsClasses({ orientation: "horizontal" })).toContain("flex-row");
    expect(blockquotePresets.root).toContain("border-s-2");
    expect(codeBlockPresets.root).toContain("text-start");
  });
});
