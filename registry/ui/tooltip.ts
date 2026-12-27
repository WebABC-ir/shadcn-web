import "@ui-sdk/web/tooltip";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/tooltip` Light DOM parts.
 * Put `hidden` on `<ui-tooltip-content>` in initial HTML to prevent FOUC.
 */
export const tooltipClasses = {
  content:
    "z-50 max-w-xs rounded-md bg-primary px-3 py-1.5 text-start text-xs text-primary-foreground shadow-md data-[starting-style]:opacity-0 data-[ending-style]:opacity-0",
  arrow: "fill-primary",
  shortcut:
    "ms-2 inline-flex items-center rounded border border-primary-foreground/25 px-1 text-[10px] font-medium tracking-wide opacity-80",
} as const;
