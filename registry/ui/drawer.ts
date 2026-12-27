import "@ui-sdk/web/drawer";
export { createDrawerController } from "@ui-sdk/web/drawer";
import { createVariants, type VariantProps } from "../lib/variants";

/**
 * Tailwind CSS v4 variants for `<ui-drawer-content>`.
 * Leave `translate` and backdrop `opacity` untouched so `@ui-sdk/web/drawer`
 * can drive spring physics and swipe gestures cleanly.
 * Always put `hidden` on `<ui-drawer-backdrop>` and `<ui-drawer-content>` in initial HTML.
 */
export const drawerContentVariants = createVariants({
  base: "flex flex-col border border-border bg-background p-6 text-start text-foreground shadow-lg outline-none [scale:calc(1-var(--drawer-stack,0)*0.04)]",
  variants: {
    side: {
      bottom:
        "w-full max-h-[calc(100dvh-3rem)] rounded-t-2xl border-b-0 pb-[max(1.5rem,env(safe-area-inset-bottom))]",
      top: "w-full max-h-[calc(100dvh-3rem)] rounded-b-2xl border-t-0",
      start: "h-dvh w-[min(calc(100vw-2rem),24rem)] rounded-e-2xl border-s-0",
      end: "h-dvh w-[min(calc(100vw-2rem),24rem)] rounded-s-2xl border-e-0",
    },
  },
  defaultVariants: {
    side: "bottom",
  },
});

export type DrawerContentVariants = VariantProps<typeof drawerContentVariants>;

export const drawerClasses = {
  backdrop: "fixed inset-0 bg-black/50 backdrop-blur-xs",
  handle:
    "mx-auto mb-4 h-1.5 w-12 shrink-0 rounded-full bg-muted transition-colors hover:bg-muted-foreground/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
  title: "text-lg font-semibold leading-none tracking-tight",
  description: "mt-1.5 text-sm text-muted-foreground",
  scroll: "min-h-0 flex-1 overflow-y-auto py-4",
  footer: "mt-4 flex flex-col gap-2 sm:flex-row sm:justify-end",
} as const;
