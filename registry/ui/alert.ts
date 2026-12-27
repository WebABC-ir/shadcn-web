import { createVariants, type VariantProps } from "../lib/variants";

export const alertVariants = createVariants({
  base: "relative flex w-full items-start gap-3 rounded-[var(--radius-lg)] border p-4 text-start text-sm",
  variants: {
    variant: {
      default: "border-border bg-card text-card-foreground",
      info: "border-border bg-muted/50 text-foreground",
      success: "border-border bg-secondary text-secondary-foreground",
      warning: "border-border bg-accent text-accent-foreground",
      destructive:
        "border-border border-s-4 border-s-destructive bg-card text-card-foreground",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export type AlertVariantProps = VariantProps<typeof alertVariants>;

export function alertClasses(
  props?: AlertVariantProps & { className?: string },
): string {
  return alertVariants(props);
}

export const alertPresets = {
  icon: "mt-0.5 shrink-0 text-current",
  body: "flex min-w-0 flex-1 flex-col gap-1 text-start",
  title: "font-medium leading-tight tracking-tight",
  description: "text-xs leading-relaxed text-muted-foreground",
} as const;
