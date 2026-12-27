import "@ui-sdk/web/collapsible";

export { createCollapsibleController } from "@ui-sdk/web/collapsible";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/collapsible` Light DOM parts.
 * Put `hidden` on `<ui-collapsible-panel>` in initial HTML to prevent FOUC.
 */
export const collapsibleClasses = {
  root: "flex w-full flex-col gap-2 text-start",
  trigger:
    "inline-flex w-full items-center justify-between gap-2 rounded-md border border-border bg-background px-3 py-2 text-start text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
  panel:
    "h-[var(--collapsible-panel-height)] overflow-hidden text-start text-sm text-muted-foreground transition-[height] duration-200 ease-out data-[starting-style]:h-0 data-[ending-style]:h-0",
} as const;

/**
 * Zero-JS native `<details>` / `<summary>` collapsible classes.
 * Works with 0 KB JavaScript, instant SSR/SEO indexing, and full keyboard support.
 */
export const nativeCollapsibleClasses = {
  root: "group flex w-full flex-col gap-2 text-start",
  trigger:
    "inline-flex w-full cursor-pointer list-none items-center justify-between gap-2 rounded-md border border-border bg-background px-3 py-2 text-start text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden",
  panel: "text-start text-sm text-muted-foreground",
} as const;
