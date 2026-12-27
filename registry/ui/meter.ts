import "@ui-sdk/web/meter";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/meter` Light DOM parts.
 */
export const meterClasses = {
  root: "flex w-full flex-col gap-1.5 text-start",
  header: "flex items-center justify-between gap-2 text-xs",
  label: "font-medium text-foreground",
  value: "font-mono tabular-nums text-muted-foreground",
  track: "relative h-2 w-full overflow-hidden rounded-full bg-secondary",
  indicator:
    "h-full rounded-full bg-primary transition-[width] duration-200 ease-out",
} as const;
