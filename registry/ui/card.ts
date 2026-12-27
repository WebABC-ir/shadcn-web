import { createVariants, type VariantProps } from "../lib/variants";

export const cardVariants = createVariants({
  base: "flex flex-col rounded-[var(--radius-lg)] border text-start text-card-foreground",
  variants: {
    variant: {
      default: "border-border bg-card shadow-[var(--surface-shadow)]",
      outline: "border-border bg-background",
      muted: "border-border bg-muted/40",
      interactive:
        "border-border bg-card shadow-[var(--surface-shadow)] transition-colors hover:border-foreground/25 hover:bg-accent/30",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export type CardVariantProps = VariantProps<typeof cardVariants>;

export function cardClasses(
  props?: CardVariantProps & { className?: string },
): string {
  return cardVariants(props);
}

export const cardPresets = {
  header: "flex items-start justify-between gap-3 p-5 pb-3 text-start",
  title: "font-[var(--font-heading)] text-base font-semibold leading-snug",
  description: "text-sm text-muted-foreground",
  content: "p-5 pt-0 text-sm text-start",
  footer: "flex items-center justify-end gap-2 border-t border-border p-4",
} as const;
