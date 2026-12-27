import "@ui-sdk/web/toggle";
import { createVariants, type VariantProps } from "../lib/variants";

/**
 * Tailwind CSS v4 variants for `<button>` inside `<ui-toggle>` and `<ui-toggle-group>`.
 */
export const toggleVariants = createVariants({
  base: "inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors hover:bg-muted hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[pressed]:bg-accent data-[pressed]:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  variants: {
    variant: {
      default: "bg-transparent",
      outline:
        "border border-input bg-transparent shadow-xs hover:bg-accent hover:text-accent-foreground",
    },
    size: {
      default: "h-9 min-w-9 px-2.5",
      sm: "h-8 min-w-8 px-2 text-xs",
      lg: "h-10 min-w-10 px-3",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
});

export type ToggleVariants = VariantProps<typeof toggleVariants>;

export const toggleGroupClasses = {
  root: "inline-flex items-center gap-1 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
  icon: "inline-flex items-center justify-center data-[mirror]:rtl:-scale-x-100",
} as const;
