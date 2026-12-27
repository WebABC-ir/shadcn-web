import "@ui-sdk/web/scroll-area";

export { createScrollAreaController } from "@ui-sdk/web/scroll-area";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/scroll-area` Light DOM parts.
 */
export const scrollAreaClasses = {
  root: "relative overflow-hidden rounded-lg border border-border bg-background text-start",
  viewport:
    "size-full rounded-[inherit] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
  content: "min-w-full p-3",
  scrollbar:
    "flex touch-none select-none p-0.5 opacity-0 transition-opacity duration-150 data-[visible]:opacity-100 data-[orientation=vertical]:w-2.5 data-[orientation=horizontal]:h-2.5 data-[orientation=horizontal]:flex-col",
  thumb: "relative flex-1 rounded-full bg-border hover:bg-muted-foreground/60",
  corner: "bg-transparent",
} as const;
