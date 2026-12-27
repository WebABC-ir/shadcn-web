import "@ui-sdk/web/password-input";

export { createPasswordInputController } from "@ui-sdk/web/password-input";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/password-input` Light DOM parts.
 */
export const passwordInputClasses = {
  root: "flex h-10 w-full items-center gap-1.5 rounded-md border border-border bg-background px-3 text-foreground shadow-xs focus-within:outline-2 focus-within:outline-ring data-[disabled]:opacity-50",
  control:
    "min-w-0 flex-1 bg-transparent text-start text-sm text-foreground placeholder:text-muted-foreground outline-none",
  toggle:
    "inline-flex size-7 shrink-0 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-ring",
} as const;
