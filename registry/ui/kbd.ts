import { createVariants, type VariantProps } from "../lib/variants";

export const kbdVariants = createVariants({
  base: "inline-flex items-center justify-center rounded-[var(--radius-sm)] border font-mono text-[0.75rem] font-medium leading-none select-none",
  variants: {
    variant: {
      default:
        "border-border bg-muted px-1.5 py-0.5 text-muted-foreground shadow-[var(--surface-shadow)]",
      outline: "border-border bg-background px-1.5 py-0.5 text-foreground",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export type KbdVariantProps = VariantProps<typeof kbdVariants>;

export function kbdClasses(
  props?: KbdVariantProps & { className?: string },
): string {
  return kbdVariants(props);
}

export const kbdPresets = {
  group: "inline-flex items-center gap-1",
} as const;
