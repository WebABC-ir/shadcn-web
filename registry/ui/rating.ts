import "@ui-sdk/web/rating";

export { createRatingController, ratingItemValues } from "@ui-sdk/web/rating";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/rating` Light DOM parts.
 */
export const ratingClasses = {
  root: "inline-flex items-center gap-1 data-[disabled]:opacity-50",
  item: "relative inline-flex size-5 items-center justify-center text-muted-foreground transition-colors data-[filled]:text-primary data-[highlighted]:text-primary/80",
} as const;
