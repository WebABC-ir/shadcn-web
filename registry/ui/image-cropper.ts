import "@ui-sdk/web/image-cropper";

export { createImageCropperController } from "@ui-sdk/web/image-cropper";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/image-cropper` Light DOM parts.
 */
export const imageCropperClasses = {
  root: "flex flex-col gap-3 text-start",
  viewport:
    "relative h-48 w-full overflow-hidden rounded-md border border-border bg-muted/40 p-3 select-none",
  selection:
    "border-2 border-primary shadow-[0_0_0_9999px_rgb(0_0_0/0.4)] focus-visible:outline-2 focus-visible:outline-ring",
  handle:
    "size-3 rounded-full border-2 border-primary bg-background shadow-xs focus-visible:outline-2 focus-visible:outline-ring",
  controls: "flex flex-wrap items-center gap-2",
  button:
    "inline-flex h-8 items-center justify-center rounded-md border border-border bg-background px-2.5 text-xs font-medium text-foreground shadow-xs transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-ring",
} as const;
