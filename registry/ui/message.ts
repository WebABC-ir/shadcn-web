import { createVariants, type VariantProps } from "../lib/variants";

export const messageVariants = createVariants({
  base: "group/message flex w-full gap-3 text-start",
  variants: {
    role: {
      assistant: "flex-row items-start",
      user: "flex-row-reverse items-start",
      system: "justify-center items-center text-xs text-muted-foreground",
    },
  },
  defaultVariants: {
    role: "assistant",
  },
});

export type MessageVariantProps = VariantProps<typeof messageVariants>;

export function messageClasses(
  props?: MessageVariantProps & { className?: string },
): string {
  return messageVariants(props);
}

export const messagePresets = {
  avatar: "mt-0.5 shrink-0",
  body: "flex min-w-0 flex-1 flex-col gap-1.5",
  header: "flex items-center gap-2 text-xs text-muted-foreground",
  author: "font-medium text-foreground",
  timestamp: "text-[11px] tabular-nums text-muted-foreground",
  content: "text-sm leading-relaxed text-foreground text-start",
  footer: "flex items-center gap-1.5 pt-1 text-xs text-muted-foreground",
  actions:
    "inline-flex items-center gap-1 opacity-0 transition-opacity group-hover/message:opacity-100 group-focus-within/message:opacity-100",
} as const;
