import { createVariants, type VariantProps } from "../lib/variants";

export const attachmentVariants = createVariants({
  base: "inline-flex items-center gap-2.5 rounded-[var(--radius-md)] border border-border bg-muted/40 text-start text-sm text-foreground transition-colors",
  variants: {
    size: {
      default: "px-3 py-2",
      sm: "px-2.5 py-1.5 text-xs",
    },
    variant: {
      default: "bg-muted/40",
      card: "bg-card shadow-xs",
    },
  },
  defaultVariants: {
    size: "default",
    variant: "default",
  },
});

export type AttachmentVariantProps = VariantProps<typeof attachmentVariants>;

export function attachmentClasses(
  props?: AttachmentVariantProps & { className?: string },
): string {
  return attachmentVariants(props);
}

export const attachmentPresets = {
  list: "flex flex-wrap items-center gap-2",
  preview: "size-9 shrink-0 rounded-[var(--radius-sm)] object-cover",
  icon: "flex size-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-background border border-border text-muted-foreground",
  info: "flex min-w-0 flex-col text-start",
  name: "truncate text-xs font-medium text-foreground max-w-44",
  meta: "text-[11px] text-muted-foreground tabular-nums",
  remove:
    "ms-1 inline-flex size-5 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
} as const;
