import { createVariants, type VariantProps } from "../lib/variants";

export const badgeVariants = createVariants({
  base: "inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-full border font-medium leading-none transition-colors",
  variants: {
    variant: {
      default: "border-transparent bg-primary text-primary-foreground",
      secondary: "border-transparent bg-secondary text-secondary-foreground",
      outline: "border-border bg-background text-foreground",
      destructive:
        "border-transparent bg-destructive text-destructive-foreground",
      muted: "border-border bg-muted text-muted-foreground",
    },
    size: {
      sm: "px-2 py-0.5 text-[0.6875rem]",
      default: "px-2.5 py-1 text-xs",
      lg: "px-3 py-1.5 text-sm",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
});

export type BadgeVariantProps = VariantProps<typeof badgeVariants>;

export function badgeClasses(
  props?: BadgeVariantProps & { className?: string },
): string {
  return badgeVariants(props);
}
