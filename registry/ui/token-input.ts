import "@ui-sdk/web/token-input";

export {
  createTokenInputController,
  defaultCodec,
  fromText,
  toLabel,
  toText,
} from "@ui-sdk/web/token-input";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/token-input` Light DOM parts.
 */
export const tokenInputClasses = {
  root: "flex min-h-10 w-full flex-wrap items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1.5 text-start text-sm text-foreground shadow-xs focus-within:outline-2 focus-within:outline-ring",
  editor: "min-w-24 flex-1 text-start outline-none",
  token:
    "inline-flex items-center gap-1 rounded-sm border border-border bg-secondary px-1.5 py-0.5 text-xs font-medium text-secondary-foreground",
  tokenRemove:
    "inline-flex size-4 cursor-pointer items-center justify-center rounded-xs text-muted-foreground hover:bg-accent hover:text-accent-foreground",
} as const;
