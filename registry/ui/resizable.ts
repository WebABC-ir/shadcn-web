import "@ui-sdk/web/resizable";

export {
  createResizableController,
  resizableStorageKey,
} from "@ui-sdk/web/resizable";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/resizable` Light DOM parts.
 */
export const resizableClasses = {
  root: "flex h-36 w-full overflow-hidden rounded-lg border border-border bg-background",
  panel:
    "flex min-w-0 flex-col justify-center gap-1 overflow-hidden p-4 text-start",
  handle:
    "relative flex w-2 shrink-0 cursor-col-resize items-center justify-center bg-border/60 transition-colors hover:bg-primary/30 focus-visible:bg-primary/40 focus-visible:outline-2 focus-visible:outline-ring data-[dragging]:bg-primary/50",
  handleGrip: "h-6 w-0.5 rounded-full bg-muted-foreground/60",
} as const;
