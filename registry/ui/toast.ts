import "@ui-sdk/web/toast";
import "@ui-sdk/web/overlays";
export { createToaster, toast } from "@ui-sdk/web";
import { createVariants, type VariantProps } from "../lib/variants";

/**
 * Tailwind CSS v4 variants for `<ui-toast>` inside `<ui-toast-region>`.
 */
export const toastVariants = createVariants({
  base: "flex items-start gap-3 rounded-lg border p-4 text-start shadow-lg select-none transition-[translate,scale,opacity,height] duration-300 data-[swiping]:transition-none data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 motion-reduce:transition-opacity",
  variants: {
    type: {
      default: "border-border bg-background text-foreground",
      success: "border-border bg-background text-foreground",
      info: "border-border bg-background text-foreground",
      warning: "border-border bg-background text-foreground",
      error: "border-destructive/40 bg-destructive text-destructive-foreground",
      loading: "border-border bg-background text-foreground",
    },
  },
  defaultVariants: {
    type: "default",
  },
});

export type ToastVariants = VariantProps<typeof toastVariants>;

export const toastClasses = {
  region:
    "fixed z-50 m-4 w-[min(calc(100vw-2rem),22.25rem)] outline-none data-[side=bottom]:bottom-0 data-[side=top]:top-0 data-[align=start]:start-0 data-[align=end]:end-0 data-[align=center]:start-1/2 data-[align=center]:-translate-x-1/2 rtl:data-[align=center]:translate-x-1/2",
  title: "text-sm font-semibold leading-tight",
  description: "mt-1 text-xs text-muted-foreground",
  action:
    "ms-auto inline-flex h-7 shrink-0 items-center justify-center rounded-sm bg-primary px-2.5 text-xs font-medium text-primary-foreground hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-ring",
  close:
    "inline-flex h-7 shrink-0 items-center justify-center rounded-sm border border-border bg-background px-2 text-xs font-medium text-foreground hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring",
} as const;
