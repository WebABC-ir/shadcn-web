import "@ui-sdk/web/trigger-menu";

export {
  createTriggerMenuController,
  textFieldAdapter,
} from "@ui-sdk/web/trigger-menu";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/trigger-menu` Light DOM parts.
 */
export const triggerMenuClasses = {
  root: "relative flex flex-col gap-1.5 text-start",
  input:
    "flex min-h-16 w-full rounded-md border border-border bg-background px-3 py-2 text-start text-sm text-foreground shadow-xs placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring",
  content:
    "min-w-48 rounded-md border border-border bg-popover p-1 text-start text-popover-foreground shadow-md",
  list: "flex flex-col gap-0.5",
  item: "flex cursor-pointer items-center gap-2 rounded-sm px-2 py-1.5 text-start text-sm select-none outline-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground",
  empty: "px-2 py-2 text-center text-xs text-muted-foreground",
} as const;
