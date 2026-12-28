import { createVariants, type VariantProps } from "../lib/variants";

export const bubbleVariants = createVariants({
  base: "inline-block max-w-[85%] rounded-2xl text-start text-sm leading-relaxed break-words",
  variants: {
    variant: {
      user: "bg-primary text-primary-foreground rounded-ee-sm",
      assistant: "bg-muted text-foreground rounded-es-sm",
      outline: "border border-border bg-card text-card-foreground",
      system: "bg-secondary/60 text-secondary-foreground text-xs",
    },
    size: {
      default: "px-4 py-2.5",
      compact: "px-3 py-1.5 text-xs",
    },
  },
  defaultVariants: {
    variant: "user",
    size: "default",
  },
});

export type BubbleVariantProps = VariantProps<typeof bubbleVariants>;

export function bubbleClasses(
  props?: BubbleVariantProps & { className?: string },
): string {
  return bubbleVariants(props);
}
