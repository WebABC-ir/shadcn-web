import { createVariants, type VariantProps } from "../lib/variants";

export const spinnerVariants = createVariants({
  base: "inline-block animate-spin rounded-full border-2 border-current border-t-transparent text-primary motion-reduce:animate-none",
  variants: {
    size: {
      sm: "size-4",
      default: "size-5",
      lg: "size-7 border-[3px]",
      xl: "size-10 border-[3px]",
    },
  },
  defaultVariants: {
    size: "default",
  },
});

export type SpinnerVariantProps = VariantProps<typeof spinnerVariants>;

export function spinnerClasses(
  props?: SpinnerVariantProps & { className?: string },
): string {
  return spinnerVariants(props);
}
