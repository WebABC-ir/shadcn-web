import "@ui-sdk/web/accordion";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/accordion` Light DOM parts.
 * Put `hidden` (or `hidden="until-found"` with `hidden-until-found`) on closed
 * `<ui-accordion-panel>` elements in initial HTML to prevent FOUC.
 */
export const accordionClasses = {
  root: "w-full divide-y divide-border",
  item: "border-b border-border last:border-b-0",
  header: "flex",
  trigger:
    "flex flex-1 items-center justify-between gap-4 py-4 text-start text-sm font-medium text-foreground transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-muted-foreground [&>svg]:transition-transform [&>svg]:duration-200 [&[data-open]>svg]:rotate-180",
  panel:
    "h-[var(--accordion-panel-height)] overflow-hidden text-sm text-muted-foreground transition-[height] duration-200 ease-out data-[starting-style]:h-0 data-[ending-style]:h-0 motion-reduce:transition-none",
  panelBody: "pb-4 pt-0 text-start",
} as const;

/**
 * Zero-JS native `<details>` / `<summary>` Tailwind CSS v4 class presets.
 * Add a shared `name="group-id"` attribute on sibling `<details>` elements for
 * native single-open (exclusive) accordion behavior with 0 KB JavaScript.
 */
export const nativeAccordionClasses = {
  root: "w-full divide-y divide-border",
  item: "group border-b border-border last:border-b-0",
  summary:
    "flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-start text-sm font-medium text-foreground transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-muted-foreground [&>svg]:transition-transform [&>svg]:duration-200 group-open:[&>svg]:rotate-180",
  content: "pb-4 pt-0 text-start text-sm text-muted-foreground",
} as const;
