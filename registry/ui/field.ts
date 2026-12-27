import "@ui-sdk/web/field";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/field` Light DOM parts.
 */
export const fieldClasses = {
  set: "contents",
  fieldset: "flex flex-col gap-4 border-0 p-0 m-0",
  legend:
    "text-sm font-semibold text-foreground data-[disabled]:opacity-50 text-start",
  group: "flex flex-col gap-4",
  root: "flex flex-col gap-1.5 text-start",
  label:
    "text-sm font-medium leading-none text-foreground data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 data-[invalid]:text-destructive",
  description:
    "text-xs text-muted-foreground data-[disabled]:opacity-50 text-start",
  error: "text-xs font-medium text-destructive text-start",
} as const;
