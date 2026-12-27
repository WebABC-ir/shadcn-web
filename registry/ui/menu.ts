import "@ui-sdk/web/menu";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/menu` Light DOM parts.
 * Put `hidden` on `<ui-menu-content>` and `<ui-menu-sub-content>` to prevent FOUC.
 */
export const menuClasses = {
  content:
    "z-50 min-w-44 overflow-hidden rounded-md border border-border bg-popover p-1 text-start text-popover-foreground shadow-md outline-none data-[starting-style]:opacity-0",
  item: "relative flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-start text-sm outline-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
  checkboxItem:
    "relative flex cursor-pointer select-none items-center gap-2 rounded-sm py-1.5 ps-8 pe-2 text-start text-sm outline-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
  radioItem:
    "relative flex cursor-pointer select-none items-center gap-2 rounded-sm py-1.5 ps-8 pe-2 text-start text-sm outline-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
  indicator:
    "absolute inset-inline-start-2 flex size-3.5 items-center justify-center",
  groupLabel: "px-2 py-1.5 text-start text-xs font-semibold text-foreground",
  separator: "-mx-1 my-1 h-px bg-border",
  shortcut: "ms-auto text-xs tracking-widest text-muted-foreground",
} as const;
