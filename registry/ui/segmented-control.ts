import "@ui-sdk/web/segmented-control";

export { createSegmentedControlController } from "@ui-sdk/web/segmented-control";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/segmented-control` Light DOM parts.
 */
export const segmentedControlClasses = {
  root: "relative inline-flex items-center gap-0.5 rounded-md border border-border bg-muted p-0.5 isolate data-[orientation=vertical]:flex-col data-[disabled]:opacity-50",
  indicator:
    "absolute top-[var(--segmented-control-indicator-top)] start-[var(--segmented-control-indicator-left)] h-[var(--segmented-control-indicator-height)] w-[var(--segmented-control-indicator-width)] rounded-sm border border-border bg-background shadow-xs transition-all",
  item: "relative z-10 inline-flex h-8 flex-1 items-center justify-center rounded-sm px-3 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground data-[checked]:text-foreground focus-visible:outline-2 focus-visible:outline-ring data-[disabled]:opacity-50",
} as const;
