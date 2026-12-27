import "@ui-sdk/web/timeline";

export { createTimelineController } from "@ui-sdk/web/timeline";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/timeline` Light DOM parts.
 */
export const timelineClasses = {
  root: "flex flex-col gap-3 text-start",
  item: "relative flex flex-col gap-0.5 ps-6 text-start outline-none focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-ring",
  marker:
    "absolute top-1.5 start-0 size-2.5 rounded-full border-2 border-primary bg-background data-[status=completed]:bg-primary",
  connector: "absolute top-4 bottom-0 start-1 w-px bg-border",
  title: "text-sm font-medium text-foreground",
  time: "font-mono text-xs text-muted-foreground tabular-nums",
  description: "text-xs text-muted-foreground",
} as const;
