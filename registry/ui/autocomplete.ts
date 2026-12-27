import "@ui-sdk/web/autocomplete";

export { createAutocompleteController } from "@ui-sdk/web/autocomplete";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/autocomplete` Light DOM parts.
 */
export const autocompleteClasses = {
  root: "relative flex flex-col gap-1.5 text-start",
  label: "text-sm font-medium leading-none text-foreground",
  input:
    "flex h-9 w-full rounded-md border border-border bg-background px-3 py-1 text-start text-sm text-foreground shadow-xs placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50",
  content:
    "mt-1 max-h-60 min-w-[var(--anchor-width)] overflow-auto rounded-md border border-border bg-popover p-1 text-start text-popover-foreground shadow-md",
  list: "flex flex-col gap-0.5",
  item: "relative flex cursor-pointer items-center gap-2 rounded-sm px-2 py-1.5 text-start text-sm select-none outline-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
  empty: "px-2 py-3 text-center text-sm text-muted-foreground",
} as const;
