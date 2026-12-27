import "@ui-sdk/web/switch";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/switch` Light DOM parts.
 */
export const switchClasses = {
  root: "peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent bg-input shadow-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-[checked]:bg-primary data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
  thumb:
    "pointer-events-none block size-4 rounded-full bg-background shadow-sm transition-transform data-[checked]:translate-x-4 rtl:data-[checked]:-translate-x-4",
} as const;
