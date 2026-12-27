import { createVariants, type VariantProps } from "../lib/variants";

export const buttonGroupVariants = createVariants({
  base: "inline-flex items-stretch",
  variants: {
    orientation: {
      horizontal:
        "flex-row [&>*]:rounded-none [&>*:first-child]:rounded-s-[var(--radius-control)] [&>*:last-child]:rounded-e-[var(--radius-control)] [&>*+*]:-ms-px",
      vertical:
        "flex-col [&>*]:rounded-none [&>*:first-child]:rounded-t-[var(--radius-control)] [&>*:last-child]:rounded-b-[var(--radius-control)] [&>*+*]:-mt-px",
    },
  },
  defaultVariants: {
    orientation: "horizontal",
  },
});

export type ButtonGroupVariantProps = VariantProps<typeof buttonGroupVariants>;

export function buttonGroupClasses(
  props?: ButtonGroupVariantProps & { className?: string },
): string {
  return buttonGroupVariants(props);
}
