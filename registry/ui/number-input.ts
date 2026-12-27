import "@ui-sdk/web/number-input";

export { createNumberInputController } from "@ui-sdk/web/number-input";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/number-input` Light DOM parts.
 */
export const numberInputClasses = {
  root: "flex flex-col gap-1.5 text-start",
  group:
    "inline-flex items-center overflow-hidden rounded-md border border-border bg-background shadow-xs focus-within:outline-2 focus-within:outline-ring",
  decrement:
    "inline-flex size-9 items-center justify-center border-e border-border bg-background text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground disabled:pointer-events-none disabled:opacity-50",
  increment:
    "inline-flex size-9 items-center justify-center border-s border-border bg-background text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground disabled:pointer-events-none disabled:opacity-50",
  control:
    "h-9 w-16 bg-transparent px-2 text-center font-mono text-sm tabular-nums text-foreground outline-none",
  scrubArea: "inline-flex cursor-ew-resize items-center gap-2 select-none",
} as const;
