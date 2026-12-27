import { createVariants, type VariantProps } from "../lib/variants";

export const stepsVariants = createVariants({
  base: "flex list-none m-0 p-0 text-start",
  variants: {
    orientation: {
      horizontal: "flex-row items-start gap-4",
      vertical: "flex-col gap-4",
    },
  },
  defaultVariants: {
    orientation: "vertical",
  },
});

export type StepsVariantProps = VariantProps<typeof stepsVariants>;

export function stepsClasses(
  props?: StepsVariantProps & { className?: string },
): string {
  return stepsVariants(props);
}

export const stepsPresets = {
  item: "relative flex items-start gap-3 text-start",
  marker:
    "flex size-7 shrink-0 items-center justify-center rounded-full border border-border bg-background font-mono text-xs font-semibold text-muted-foreground data-[state=current]:border-primary data-[state=current]:bg-primary data-[state=current]:text-primary-foreground data-[state=complete]:border-primary data-[state=complete]:bg-secondary data-[state=complete]:text-foreground",
  body: "flex min-w-0 flex-col gap-0.5 text-start",
  title: "text-sm font-medium text-foreground",
  description: "text-xs text-muted-foreground",
} as const;
