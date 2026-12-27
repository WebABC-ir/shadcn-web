import "@ui-sdk/web/menu";
import "@ui-sdk/web/menubar";

export { createMenubarController } from "@ui-sdk/web/menubar";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/menubar` Light DOM parts.
 */
export const menubarClasses = {
  root: "inline-flex items-center gap-1 rounded-md border border-border bg-background p-1 shadow-xs",
  trigger:
    "inline-flex h-8 items-center justify-center rounded-sm px-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground data-[open]:bg-accent data-[open]:text-accent-foreground focus-visible:outline-2 focus-visible:outline-ring",
  content:
    "min-w-44 rounded-md border border-border bg-popover p-1 text-start text-popover-foreground shadow-md",
  item: "relative flex cursor-pointer items-center gap-2 rounded-sm px-2 py-1.5 text-start text-sm select-none outline-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-[disabled]:opacity-50",
  separator: "my-1 -mx-1 h-px bg-border",
} as const;
