import "@ui-sdk/web/avatar";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/avatar` Light DOM parts.
 */
export const avatarClasses = {
  root: "relative inline-flex size-10 shrink-0 overflow-hidden rounded-full border border-border bg-muted text-foreground",
  image: "aspect-square size-full object-cover",
  fallback:
    "flex size-full items-center justify-center rounded-full bg-muted text-xs font-medium text-muted-foreground",
} as const;
