import "@ui-sdk/web/radio";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/radio` Light DOM parts.
 */
export const radioClasses = {
  group:
    "flex flex-col gap-2.5 data-[orientation=horizontal]:flex-row data-[orientation=horizontal]:items-center data-[orientation=horizontal]:gap-4",
  root: "inline-flex size-4 shrink-0 items-center justify-center rounded-full border border-primary bg-background text-primary shadow-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
  indicator: "size-2 rounded-full bg-primary",
} as const;
