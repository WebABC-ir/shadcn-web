import "@ui-sdk/web/navigation-menu";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/navigation-menu` Light DOM parts.
 */
export const navigationMenuClasses = {
  root: "relative z-10 flex max-w-max items-center",
  list: "flex list-none items-center gap-1 p-0 m-0 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
  item: "relative",
  trigger:
    "inline-flex h-9 items-center justify-center gap-1.5 rounded-md bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-[open]:bg-accent/60 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&>svg]:size-3.5 [&>svg]:transition-transform [&[data-open]>svg]:rotate-180",
  viewport:
    "[--panel-height:var(--available-height)] relative overflow-hidden rounded-lg border border-border bg-popover text-popover-foreground shadow-lg w-[var(--viewport-width)] h-[var(--viewport-height)] transition-[width,height,opacity] duration-200 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 motion-reduce:transition-none",
  content:
    "absolute top-0 start-0 max-h-[var(--available-height,var(--panel-height))] overflow-y-auto p-3 text-start transition-[opacity,translate] duration-200 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 motion-reduce:transition-none",
  link: "block select-none rounded-md p-2.5 text-start text-sm leading-snug no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-ring data-[current]:bg-accent/60 data-[current]:font-medium",
  linkIcon:
    "inline-flex size-4 shrink-0 items-center justify-center data-[mirror]:rtl:-scale-x-100",
  indicator:
    "pointer-events-none absolute h-0.5 bg-primary opacity-0 transition-all duration-200 data-[visible]:opacity-100",
} as const;
