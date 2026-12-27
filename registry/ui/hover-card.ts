import "@ui-sdk/web/hover-card";

export { createHoverCardController } from "@ui-sdk/web/hover-card";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/hover-card` Light DOM parts.
 * Put `hidden` on `<ui-hover-card-content>` in initial HTML to prevent FOUC.
 */
export const hoverCardClasses = {
  trigger:
    "font-medium text-foreground underline underline-offset-4 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
  content:
    "z-50 w-72 rounded-lg border border-border bg-popover p-4 text-start text-popover-foreground shadow-md outline-none transition-[opacity,transform] duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0",
  arrow: "fill-popover stroke-border",
} as const;
