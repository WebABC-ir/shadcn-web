import "@ui-sdk/web/button";
import { createVariants, type VariantProps } from "../lib/variants";

export const buttonVariants = createVariants({
  base: "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-control)] text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
  variants: {
    variant: {
      default: "bg-primary text-primary-foreground hover:bg-primary/90",
      secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
      outline:
        "border border-border bg-background hover:bg-accent hover:text-accent-foreground",
      ghost: "hover:bg-accent hover:text-accent-foreground",
      destructive:
        "bg-destructive text-destructive-foreground hover:bg-destructive/90",
      link: "text-primary underline-offset-4 hover:underline",
    },
    size: {
      default: "h-[var(--control-height)] px-[var(--control-padding-x)]",
      sm: "h-[var(--control-height-sm)] px-3 text-xs",
      lg: "h-11 px-6 text-base",
      icon: "size-[var(--control-height)]",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
});

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;

export function buttonClasses(
  props?: ButtonVariantProps & { className?: string },
): string {
  return buttonVariants(props);
}
