import "@ui-sdk/web/popover";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/popover` Light DOM parts.
 * Put `hidden` on `<ui-popover-content>` in initial HTML to prevent FOUC.
 */
export const popoverClasses = {
  content:
    "z-50 w-72 rounded-lg border border-border bg-popover p-4 text-start text-popover-foreground shadow-md outline-none data-[starting-style]:opacity-0",
  title: "text-sm font-semibold leading-none",
  description: "mt-1.5 text-sm text-muted-foreground",
} as const;
