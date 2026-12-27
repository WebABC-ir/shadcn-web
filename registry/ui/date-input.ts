import "@ui-sdk/web/date-input";

export { createDateInputController } from "@ui-sdk/web/date-input";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/date-input` Light DOM parts.
 */
export const dateInputClasses = {
  root: "inline-flex h-9 items-center gap-0.5 rounded-md border border-border bg-background px-3 font-mono text-sm tabular-nums text-foreground shadow-xs focus-within:outline-2 focus-within:outline-ring data-[invalid]:border-destructive data-[disabled]:opacity-50",
  segment:
    "inline-flex min-w-[1.5ch] items-center justify-center rounded-sm px-0.5 text-center outline-none focus:bg-primary focus:text-primary-foreground data-[placeholder]:text-muted-foreground",
  literal: "px-0.5 text-muted-foreground select-none",
} as const;
