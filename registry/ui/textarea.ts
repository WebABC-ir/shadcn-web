import "@ui-sdk/web/textarea";

export { createInputController } from "@ui-sdk/web/textarea";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/textarea` Light DOM parts.
 */
export const textareaClasses = {
  root: "block w-full",
  control:
    "flex min-h-20 max-h-60 w-full rounded-md border border-input bg-background px-3 py-2 text-start text-sm text-foreground shadow-xs transition-colors placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-destructive",
} as const;
