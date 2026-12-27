import "@ui-sdk/web/tree";

export {
  createTreeController,
  toggleTreeChecked,
  treeCheckedStates,
  treeFromPaths,
  visibleTreeRows,
} from "@ui-sdk/web/tree";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/tree` Light DOM parts.
 */
export const treeClasses = {
  root: "flex flex-col gap-0.5 rounded-md border border-border bg-background p-1.5 text-start text-sm shadow-xs focus-visible:outline-2 focus-visible:outline-ring",
  item: "flex flex-col text-start outline-none",
  label:
    "flex cursor-pointer items-center gap-1.5 rounded-sm px-2 py-1 text-start text-foreground select-none hover:bg-accent hover:text-accent-foreground data-[selected]:bg-accent data-[selected]:font-medium",
  indicator:
    "inline-flex size-4 shrink-0 items-center justify-center text-xs text-muted-foreground transition-transform data-[expanded]:rotate-90",
  group: "flex flex-col gap-0.5 ps-4",
} as const;
