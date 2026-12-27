import "@ui-sdk/web/color-picker";

export { createColorPickerController } from "@ui-sdk/web/color-picker";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/color-picker` Light DOM parts.
 */
export const colorPickerClasses = {
  root: "flex flex-col gap-3 text-start",
  area: "relative h-36 w-full cursor-crosshair overflow-hidden rounded-md border border-border [background:var(--color-area-background)]",
  areaThumb:
    "size-4 rounded-full border-2 border-white shadow-sm [background:var(--color-picker-color)] focus-visible:outline-2 focus-visible:outline-ring",
  slider:
    "relative h-3 w-full cursor-pointer rounded-full border border-border [background:var(--color-slider-background)]",
  sliderThumb:
    "size-4 rounded-full border-2 border-white shadow-sm [background:var(--color-picker-color)] focus-visible:outline-2 focus-visible:outline-ring",
  input:
    "flex h-9 w-full rounded-md border border-border bg-background px-3 font-mono text-sm text-foreground shadow-xs focus-visible:outline-2 focus-visible:outline-ring",
  swatch:
    "size-9 shrink-0 rounded-md border border-border [background:var(--color-picker-color)]",
  swatches: "flex flex-wrap items-center gap-1.5",
  swatchItem:
    "size-6 cursor-pointer rounded-sm border border-border transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-ring",
} as const;
