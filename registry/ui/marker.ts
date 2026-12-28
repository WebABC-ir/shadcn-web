import { createVariants, type VariantProps } from "../lib/variants";

export const markerVariants = createVariants({
  base: "my-4 flex w-full items-center gap-3 text-xs text-muted-foreground select-none",
  variants: {
    tone: {
      default: "text-muted-foreground",
      accent: "text-primary",
      destructive: "text-destructive",
    },
  },
  defaultVariants: {
    tone: "default",
  },
});

export type MarkerVariantProps = VariantProps<typeof markerVariants>;

export function markerClasses(
  props?: MarkerVariantProps & { className?: string },
): string {
  return markerVariants(props);
}

export const markerPresets = {
  line: "h-px flex-1 bg-border",
  label: "shrink-0 font-medium tracking-wide",
  badge:
    "shrink-0 rounded-full border border-border bg-background px-2.5 py-0.5 text-[11px] font-medium",
} as const;
