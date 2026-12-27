import "@ui-sdk/web/listbox";

export { createListboxController } from "@ui-sdk/web/listbox";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/listbox` Light DOM parts.
 */
export const listboxClasses = {
  root: "flex flex-col gap-0.5 rounded-md border border-border bg-background p-1 text-start shadow-xs focus-visible:outline-2 focus-visible:outline-ring",
  item: "relative flex cursor-pointer items-center justify-between gap-2 rounded-sm px-2.5 py-1.5 text-start text-sm text-foreground select-none outline-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-[selected]:font-medium data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
  indicator: "ms-auto text-xs text-primary",
  group: "flex flex-col gap-0.5",
  groupLabel: "px-2.5 py-1 text-xs font-medium text-muted-foreground",
  separator: "my-1 h-px bg-border",
} as const;
