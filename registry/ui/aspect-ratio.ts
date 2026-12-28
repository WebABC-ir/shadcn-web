import { createVariants, type VariantProps } from "../lib/variants";

export const aspectRatioVariants = createVariants({
  base: "relative block w-full overflow-hidden rounded-[var(--radius-md)] bg-muted",
  variants: {
    ratio: {
      video: "aspect-video",
      square: "aspect-square",
      "4/3": "aspect-[4/3]",
      "3/2": "aspect-[3/2]",
      "21/9": "aspect-[21/9]",
      portrait: "aspect-[3/4]",
      vertical: "aspect-[9/16]",
    },
  },
  defaultVariants: {
    ratio: "video",
  },
});

export type AspectRatioVariantProps = VariantProps<typeof aspectRatioVariants>;

export function aspectRatioClasses(
  props?: AspectRatioVariantProps & { className?: string },
): string {
  return aspectRatioVariants(props);
}

export const aspectRatioPresets = {
  media: "size-full object-cover",
} as const;
