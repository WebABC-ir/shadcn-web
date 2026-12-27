import "@ui-sdk/web/progress";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/progress` Light DOM parts.
 */
export const progressClasses = {
  root: "flex w-full flex-col gap-1.5 text-start",
  header: "flex items-center justify-between gap-2 text-xs",
  label: "font-medium text-foreground",
  value: "font-mono tabular-nums text-muted-foreground",
  track: "relative h-2 w-full overflow-hidden rounded-full bg-secondary",
  indicator:
    "h-full rounded-full bg-primary transition-[width] duration-200 ease-out data-[indeterminate]:w-1/3 data-[indeterminate]:animate-pulse",
} as const;
