export const emptyStatePresets = {
  root: "flex flex-col items-center justify-center gap-3 rounded-[var(--radius-lg)] border border-dashed border-border bg-muted/20 p-8 text-center",
  media:
    "flex size-12 items-center justify-center rounded-full border border-border bg-background text-muted-foreground shadow-[var(--surface-shadow)]",
  title: "text-base font-semibold text-foreground",
  description: "max-w-sm text-sm text-muted-foreground",
  actions: "mt-1 flex flex-wrap items-center justify-center gap-2",
} as const;
