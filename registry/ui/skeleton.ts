import { createVariants, type VariantProps } from "../lib/variants";

export const skeletonVariants = createVariants({
  base: "block animate-pulse bg-muted motion-reduce:animate-none",
  variants: {
    shape: {
      default: "rounded-[var(--radius-md)]",
      text: "h-4 w-full rounded-[var(--radius-sm)]",
      circle: "rounded-full",
      card: "h-32 w-full rounded-[var(--radius-lg)]",
    },
  },
  defaultVariants: {
    shape: "default",
  },
});

export type SkeletonVariantProps = VariantProps<typeof skeletonVariants>;

export function skeletonClasses(
  props?: SkeletonVariantProps & { className?: string },
): string {
  return skeletonVariants(props);
}
