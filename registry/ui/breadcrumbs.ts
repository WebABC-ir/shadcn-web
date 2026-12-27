export const breadcrumbsPresets = {
  nav: "w-full text-start",
  list: "flex flex-wrap items-center gap-1.5 break-words text-sm text-muted-foreground",
  item: "inline-flex items-center gap-1.5",
  link: "transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-[var(--radius-sm)]",
  page: "font-medium text-foreground",
  separator: "select-none text-muted-foreground/70",
  ellipsis:
    "inline-flex size-6 items-center justify-center text-muted-foreground",
} as const;
