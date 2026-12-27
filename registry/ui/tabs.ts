import "@ui-sdk/web/tabs";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/tabs` Light DOM parts.
 * Keyboard arrow navigation automatically reverses under `dir="rtl"`.
 */
export const tabsClasses = {
  root: "flex flex-col gap-2",
  list: "inline-flex h-9 w-fit items-center justify-center rounded-md bg-muted p-1 text-muted-foreground",
  trigger:
    "inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 data-[selected]:bg-background data-[selected]:text-foreground data-[selected]:shadow-xs",
  panel:
    "rounded-lg border border-border bg-card p-4 text-start text-card-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
} as const;
