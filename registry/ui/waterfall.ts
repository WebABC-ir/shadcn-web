import "@ui-sdk/web/waterfall";

export {
  createWaterfallController,
  visibleWaterfallRows,
} from "@ui-sdk/web/waterfall";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/waterfall` Light DOM parts.
 */
export const waterfallClasses = {
  root: "flex flex-col overflow-hidden rounded-md border border-border bg-background text-start text-xs",
  headerRow:
    "grid grid-cols-[minmax(7rem,1fr)_4.5rem_2fr] items-center border-b border-border bg-muted/40 px-2 py-1.5 font-medium text-muted-foreground",
  row: "grid grid-cols-[minmax(7rem,1fr)_4.5rem_2fr] items-center border-b border-border px-2 py-1.5 last:border-b-0 hover:bg-accent/50 data-[selected]:bg-accent",
  rowHeader: "truncate pe-2 font-mono text-foreground",
  cell: "font-mono text-muted-foreground tabular-nums",
  bar: "relative h-4 w-full rounded-xs bg-muted/40",
} as const;
