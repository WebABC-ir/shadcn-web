import "@ui-sdk/web/toggle";
import { toggleVariants, type ToggleVariantProps } from "./toggle";

export { toggleVariants, type ToggleVariantProps };
export type ToggleVariants = ToggleVariantProps;

export const toggleGroupClasses = {
  root: "inline-flex items-center gap-1 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
  icon: "inline-flex items-center justify-center data-[mirror]:rtl:-scale-x-100",
} as const;
