import "@ui-sdk/web/pagination";

export { createPaginationController } from "@ui-sdk/web/pagination";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/pagination` Light DOM parts.
 */
export const paginationClasses = {
  root: "mx-auto flex w-full justify-center",
  list: "flex flex-row items-center gap-1 list-none m-0 p-0",
  item: "inline-flex",
  link: "inline-flex h-9 min-w-9 items-center justify-center rounded-md border border-transparent px-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-[current]:border-border data-[current]:bg-background data-[current]:shadow-xs data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
  ellipsis:
    "inline-flex size-9 items-center justify-center text-sm text-muted-foreground",
} as const;
