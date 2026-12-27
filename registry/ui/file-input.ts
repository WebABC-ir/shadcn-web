import "@ui-sdk/web/file-input";

export {
  createFileInputController,
  formatFileSize,
  relativePath,
} from "@ui-sdk/web/file-input";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/file-input` Light DOM parts.
 */
export const fileInputClasses = {
  root: "flex flex-col gap-3 text-start",
  dropzone:
    "flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-background p-5 text-center transition-colors data-[dragging]:border-primary data-[drag-accept]:bg-accent/50 data-[drag-reject]:border-destructive",
  trigger:
    "inline-flex h-8 items-center justify-center rounded-md border border-border bg-background px-3 text-xs font-medium text-foreground shadow-xs transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-ring",
  list: "flex flex-col gap-1.5",
  item: "flex items-center justify-between gap-3 rounded-md border border-border bg-card px-3 py-2 text-start text-sm text-card-foreground",
  itemMeta: "flex min-w-0 items-center gap-2 truncate",
  itemSize: "font-mono text-xs tabular-nums text-muted-foreground",
  itemRemove:
    "inline-flex size-6 shrink-0 items-center justify-center rounded-sm text-xs text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-ring",
} as const;
