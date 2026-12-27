import "@ui-sdk/web/checkbox";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/checkbox` Light DOM parts.
 */
export const checkboxClasses = {
  group: "flex flex-col gap-2.5",
  root: "inline-flex size-4 shrink-0 items-center justify-center rounded-sm border border-primary bg-background text-primary-foreground shadow-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-[checked]:bg-primary data-[indeterminate]:bg-primary data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
  indicator: "flex items-center justify-center text-current",
} as const;
