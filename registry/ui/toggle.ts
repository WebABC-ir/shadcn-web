import "@ui-sdk/web/toggle";
import { createVariants, type VariantProps } from "../lib/variants";

export const toggleVariants = createVariants({
  base: "inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] text-sm font-medium transition-colors outline-none hover:bg-muted hover:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 data-[pressed]:bg-accent data-[pressed]:text-accent-foreground aria-[pressed=true]:bg-accent aria-[pressed=true]:text-accent-foreground",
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

export type ToggleVariantProps = VariantProps<typeof toggleVariants>;

export function toggleClasses(
  props?: ToggleVariantProps & { className?: string },
): string {
  return toggleVariants(props);
}
