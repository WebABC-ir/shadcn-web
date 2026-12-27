import "@ui-sdk/web/slider";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/slider` Light DOM parts.
 * Each `<ui-slider-thumb>` renders a visually hidden `<input type="range">` inside it,
 * so focus rings use `has-[:focus-visible]:...`.
 */
export const sliderClasses = {
  root: "relative flex w-full flex-col gap-2 select-none touch-none data-[orientation=vertical]:h-48 data-[orientation=vertical]:w-auto data-[disabled]:opacity-50",
  value: "text-sm font-medium tabular-nums text-muted-foreground",
  control:
    "relative flex h-5 w-full cursor-pointer items-center data-[orientation=vertical]:h-full data-[orientation=vertical]:w-5 data-[orientation=vertical]:flex-col",
  track:
    "relative h-1.5 w-full grow rounded-full bg-muted data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5",
  indicator:
    "h-full rounded-full bg-primary data-[orientation=vertical]:w-full",
  thumb:
    "block size-4 rounded-full border-2 border-primary bg-background shadow-sm transition-transform hover:scale-110 data-[dragging]:scale-115 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring data-[disabled]:pointer-events-none",
} as const;
