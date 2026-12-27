import "@ui-sdk/web/carousel";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/carousel` Light DOM parts.
 */
export const carouselClasses = {
  root: "relative w-full",
  viewport: "overflow-hidden rounded-lg",
  content: "flex gap-4",
  item: "min-w-0 shrink-0 grow-0 basis-full",
  control:
    "inline-flex size-8 items-center justify-center rounded-full border border-input bg-background text-foreground shadow-xs transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50",
  indicatorGroup: "mt-3 flex items-center justify-center gap-1.5",
  indicator:
    "size-2 rounded-full bg-muted transition-colors data-[selected]:w-5 data-[selected]:bg-primary",
} as const;
