import { createVariants, type VariantProps } from "../lib/variants";

export const inputGroupVariants = createVariants({
  base: "group/input-group relative flex w-full items-center rounded-[var(--radius-md)] border border-input bg-background text-start shadow-xs transition-[color,box-shadow] has-[:focus-visible]:border-ring has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring/50 has-[[aria-invalid=true]]:border-destructive has-[[aria-invalid=true]]:ring-destructive/20",
  variants: {
    size: {
      default: "min-h-9",
      sm: "min-h-8 text-xs",
      lg: "min-h-11",
    },
  },
  defaultVariants: {
    size: "default",
  },
});

export type InputGroupVariantProps = VariantProps<typeof inputGroupVariants>;

export function inputGroupClasses(
  props?: InputGroupVariantProps & { className?: string },
): string {
  return inputGroupVariants(props);
}

export const inputGroupPresets = {
  input:
    "flex-1 min-w-0 border-0 bg-transparent px-3 py-1.5 text-sm text-foreground placeholder:text-muted-foreground outline-none focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
  textarea:
    "flex-1 min-w-0 resize-none border-0 bg-transparent px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
  addon:
    "flex shrink-0 items-center gap-1.5 px-2.5 text-xs font-medium text-muted-foreground select-none",
  addonStart: "border-e border-border",
  addonEnd: "border-s border-border",
  button: "mx-1 shrink-0",
} as const;
