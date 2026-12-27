import "@ui-sdk/web/combobox";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/combobox` Light DOM parts.
 * Put `hidden` on `<ui-combobox-content>` in initial HTML to prevent FOUC.
 */
export const comboboxClasses = {
  root: "relative w-full",
  input:
    "flex h-[var(--control-height)] w-full rounded-[var(--radius-control)] border border-border bg-background px-3 py-1 text-sm text-foreground shadow-xs placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
  content:
    "z-50 mt-1 max-h-60 w-full overflow-auto rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-md",
  item:
    "relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
  empty: "py-6 text-center text-sm text-muted-foreground",
} as const;
