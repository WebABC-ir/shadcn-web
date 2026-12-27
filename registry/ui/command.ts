import "@ui-sdk/web/command";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/command` Light DOM parts.
 */
export const commandClasses = {
  root: "flex w-full flex-col overflow-hidden rounded-lg border border-border bg-popover text-popover-foreground shadow-md",
  inputRow: "flex items-center gap-2 border-b border-border px-3",
  input:
    "flex h-10 w-full bg-transparent py-2.5 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
  list: "max-h-72 overflow-y-auto overflow-x-hidden p-1",
  empty: "py-6 text-center text-sm text-muted-foreground",
  status: "px-3 py-1.5 text-xs text-muted-foreground",
  group: "overflow-hidden py-1 text-foreground",
  groupLabel:
    "px-2 py-1.5 text-xs font-medium text-muted-foreground text-start",
  item: "relative flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[pending]:opacity-70",
  itemIcon:
    "inline-flex size-4 shrink-0 items-center justify-center text-muted-foreground data-[mirror]:rtl:-scale-x-100",
  itemText:
    "[&_mark]:bg-transparent [&_mark]:font-semibold [&_mark]:text-foreground",
  shortcut: "ms-auto text-xs tracking-widest text-muted-foreground",
  separator: "-mx-1 my-1 h-px bg-border",
} as const;
