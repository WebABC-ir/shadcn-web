import "@ui-sdk/web/select";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/select` Light DOM parts.
 * Put `hidden` on `<ui-select-content>` in initial HTML to prevent FOUC.
 */
export const selectClasses = {
  label: "text-sm font-medium leading-none data-[disabled]:opacity-50",
  trigger:
    "inline-flex h-9 w-full items-center justify-between gap-2 rounded-md border border-input bg-background px-3 text-sm text-foreground shadow-xs transition-colors hover:bg-accent/40 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 data-[placeholder]:text-muted-foreground data-[invalid]:border-destructive",
  value: "truncate text-start",
  clear:
    "inline-flex size-8 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-ring",
  content:
    "z-50 min-w-[var(--anchor-width)] max-h-[min(18rem,var(--available-height))] overflow-y-auto rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-md outline-none transition-[opacity,scale] duration-150 data-[starting-style]:scale-96 data-[starting-style]:opacity-0 data-[ending-style]:scale-96 data-[ending-style]:opacity-0 motion-reduce:transition-none",
  input:
    "mb-1 flex h-8 w-full rounded-sm border-b border-border bg-transparent px-2 text-sm outline-none placeholder:text-muted-foreground",
  list: "flex flex-col gap-0.5",
  group: "py-1",
  groupLabel: "px-2 py-1 text-xs font-medium text-muted-foreground text-start",
  item: "relative flex cursor-pointer select-none items-center gap-2 rounded-sm py-1.5 ps-2 pe-8 text-sm outline-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
  itemIndicator:
    "pointer-events-none absolute end-2 inline-flex size-4 items-center justify-center",
  separator: "-mx-1 my-1 h-px bg-border",
  empty: "py-6 text-center text-sm text-muted-foreground",
  status: "px-2 py-1.5 text-xs text-muted-foreground",
} as const;
