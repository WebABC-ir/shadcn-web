import "@ui-sdk/web/toolbar";

export { createToolbarController } from "@ui-sdk/web/toolbar";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/toolbar` Light DOM parts.
 */
export const toolbarClasses = {
  root: "inline-flex items-center gap-1 rounded-md border border-border bg-background p-1 shadow-xs data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
  group: "inline-flex items-center gap-1",
  button:
    "inline-flex h-8 items-center justify-center gap-1.5 rounded-sm px-2.5 text-xs font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-ring data-[disabled]:opacity-50",
  link: "inline-flex h-8 items-center rounded-sm px-2.5 text-xs font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-ring",
  input:
    "h-8 rounded-sm border border-input bg-background px-2 text-start text-xs text-foreground focus-visible:outline-2 focus-visible:outline-ring",
  separator:
    "block shrink-0 bg-border data-[orientation=vertical]:mx-1 data-[orientation=vertical]:h-5 data-[orientation=vertical]:w-px data-[orientation=horizontal]:my-1 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full",
} as const;
