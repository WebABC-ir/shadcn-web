import { createVariants, type VariantProps } from "../lib/variants";

export const tableVariants = createVariants({
  base: "w-full caption-bottom text-start text-sm border-collapse",
  variants: {
    density: {
      default: "[&_th]:px-4 [&_th]:py-3 [&_td]:px-4 [&_td]:py-3",
      compact: "[&_th]:px-3 [&_th]:py-2 [&_td]:px-3 [&_td]:py-2 text-xs",
      relaxed: "[&_th]:px-5 [&_th]:py-4 [&_td]:px-5 [&_td]:py-4",
    },
  },
  defaultVariants: {
    density: "default",
  },
});

export type TableVariantProps = VariantProps<typeof tableVariants>;

export function tableClasses(
  props?: TableVariantProps & { className?: string },
): string {
  return tableVariants(props);
}

export const tablePresets = {
  wrapper:
    "relative w-full overflow-x-auto rounded-[var(--radius-md)] border border-border",
  header: "[&_tr]:border-b [&_tr]:border-border bg-muted/40",
  body: "[&_tr:last-child]:border-0",
  footer:
    "border-t border-border bg-muted/50 font-medium [&>tr]:last:border-b-0",
  row: "border-b border-border transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted",
  head: "h-10 text-start align-middle font-medium text-muted-foreground whitespace-nowrap",
  cell: "align-middle text-start text-foreground",
  caption: "mt-3 text-xs text-muted-foreground text-start",
} as const;
