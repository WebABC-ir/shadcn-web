import { createVariants, type VariantProps } from "../lib/variants";

export const itemVariants = createVariants({
  base: "group/item flex flex-wrap items-center gap-3 rounded-[var(--radius-md)] border text-start text-sm transition-colors outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50",
  variants: {
    variant: {
      default: "border-transparent bg-transparent",
      outline: "border-border bg-card",
      muted: "border-transparent bg-muted/50",
    },
    size: {
      default: "p-4 gap-4",
      sm: "px-3.5 py-2.5 gap-3",
      xs: "px-2.5 py-2 gap-2 text-xs",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
});

export type ItemVariantProps = VariantProps<typeof itemVariants>;

export function itemClasses(
  props?: ItemVariantProps & { className?: string },
): string {
  return itemVariants(props);
}

export const itemPresets = {
  group: "flex flex-col divide-y divide-border",
  separator: "my-0 h-px bg-border",
  header: "flex basis-full items-center justify-between gap-2",
  footer: "flex basis-full items-center justify-between gap-2",
  media: "flex shrink-0 items-center justify-center gap-2 self-center",
  mediaIcon:
    "flex size-9 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-border bg-muted text-foreground",
  mediaAvatar: "shrink-0",
  mediaImage:
    "size-10 shrink-0 overflow-hidden rounded-[var(--radius-sm)] object-cover",
  content: "flex min-w-0 flex-1 flex-col gap-0.5 text-start",
  title:
    "flex items-center gap-2 text-sm font-medium leading-snug text-foreground",
  description: "line-clamp-2 text-xs leading-relaxed text-muted-foreground",
  actions: "ms-auto flex shrink-0 items-center gap-2",
} as const;
