import { createVariants, type VariantProps } from "../lib/variants";

export const fieldsetVariants = createVariants({
  base: "flex flex-col gap-4 border-0 p-0 m-0 text-start disabled:opacity-60",
  variants: {
    variant: {
      default: "",
      card: "rounded-[var(--radius-lg)] border border-border bg-card p-5 shadow-[var(--surface-shadow)]",
      muted: "rounded-[var(--radius-lg)] border border-border bg-muted/40 p-5",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export type FieldsetVariantProps = VariantProps<typeof fieldsetVariants>;

export function fieldsetClasses(
  props?: FieldsetVariantProps & { className?: string },
): string {
  return fieldsetVariants(props);
}

export const fieldsetPresets = {
  legend:
    "mb-1 font-[var(--font-heading)] text-base font-semibold leading-snug text-foreground",
  description: "text-sm text-muted-foreground",
  group: "flex flex-col gap-3",
} as const;
