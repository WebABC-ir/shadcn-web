import { createVariants, type VariantProps } from "../lib/variants";

export const nativeSelectVariants = createVariants({
  base: "w-full appearance-none rounded-[var(--radius-md)] border border-input bg-background ps-3 pe-8 text-start text-sm text-foreground shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-destructive",
  variants: {
    size: {
      default: "h-9 py-1",
      sm: "h-8 py-0.5 text-xs",
      lg: "h-10 py-1.5",
    },
  },
  defaultVariants: {
    size: "default",
  },
});

export type NativeSelectVariantProps = VariantProps<
  typeof nativeSelectVariants
>;

export function nativeSelectClasses(
  props?: NativeSelectVariantProps & { className?: string },
): string {
  return nativeSelectVariants(props);
}

export const nativeSelectPresets = {
  wrapper: "relative inline-flex w-full items-center",
  icon: "pointer-events-none absolute inset-inline-end-2.5 size-4 text-muted-foreground",
} as const;
