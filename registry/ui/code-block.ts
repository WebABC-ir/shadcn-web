export const codeBlockPresets = {
  root: "overflow-hidden rounded-[var(--radius-lg)] border border-border bg-card text-start shadow-[var(--surface-shadow)]",
  header:
    "flex items-center justify-between gap-2 border-b border-border bg-muted/50 px-3.5 py-2 text-xs text-muted-foreground",
  filename: "font-mono font-medium text-foreground",
  pre: "m-0 overflow-x-auto p-3.5 font-mono text-xs leading-relaxed text-foreground",
  code: "font-mono",
} as const;
