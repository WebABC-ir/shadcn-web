import "@ui-sdk/web/date-picker";
export { createDatePickerController } from "@ui-sdk/web/date-picker";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/date-picker` and its embedded
 * `@ui-sdk/web/calendar` Light DOM parts.
 * Always put `hidden` on `<ui-date-picker-content>` in initial HTML to prevent FOUC.
 */
export const datePickerClasses = {
  root: "inline-flex flex-col gap-1.5 text-start",
  controlRow: "flex items-center gap-1.5",
  input:
    "flex h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground shadow-xs placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 data-[invalid]:border-destructive",
  trigger:
    "inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-input bg-background text-foreground shadow-xs hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50",
  clear:
    "inline-flex size-9 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-ring data-[empty]:hidden",
  hint: "text-xs text-muted-foreground",
  content:
    "z-50 rounded-lg border border-border bg-popover p-3 text-popover-foreground shadow-md outline-none transition-[opacity,scale] duration-150 data-[starting-style]:scale-96 data-[starting-style]:opacity-0 data-[ending-style]:scale-96 data-[ending-style]:opacity-0 motion-reduce:transition-none",
  preset:
    "inline-flex h-8 items-center justify-center rounded-md px-2.5 text-xs font-medium text-foreground hover:bg-accent hover:text-accent-foreground data-[selected]:bg-primary data-[selected]:text-primary-foreground",
} as const;

export const calendarClasses = {
  header: "mb-2 flex items-center justify-between gap-2",
  heading: "text-sm font-medium text-foreground",
  navButton:
    "inline-flex size-7 items-center justify-center rounded-md border border-border bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-40",
  grid: "w-full border-collapse select-none",
  weekdays: "grid grid-cols-7 gap-1 mb-1",
  weekday:
    "flex size-8 items-center justify-center text-xs font-normal text-muted-foreground",
  weeks: "grid grid-cols-7 gap-1",
  day: "inline-flex size-8 items-center justify-center rounded-md text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-ring data-[selected]:bg-primary data-[selected]:text-primary-foreground data-[today]:font-semibold data-[today]:ring-1 data-[today]:ring-ring data-[outside]:text-muted-foreground/50 data-[disabled]:pointer-events-none data-[disabled]:opacity-40 data-[unavailable]:line-through data-[unavailable]:opacity-40 data-[in-range]:bg-accent data-[in-range]:text-accent-foreground",
} as const;
