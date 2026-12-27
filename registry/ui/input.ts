import "@ui-sdk/web/input";

export { createInputController } from "@ui-sdk/web/input";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/input` Light DOM parts.
 */
export const inputClasses = {
  group:
    "flex h-10 w-full items-center gap-1.5 rounded-md border border-input bg-background px-3 text-sm text-foreground shadow-xs transition-colors has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-1 has-[input:focus-visible]:outline-ring data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 data-[invalid]:border-destructive",
  root: "flex-1 min-w-0",
  control:
    "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-start text-sm text-foreground shadow-xs transition-colors placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-destructive",
  groupControl:
    "w-full min-w-0 border-0 bg-transparent py-1.5 text-start text-sm text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed",
  addon: "shrink-0 text-xs text-muted-foreground select-none",
  clear:
    "inline-flex size-6 shrink-0 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-ring",
} as const;
