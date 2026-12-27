import "@ui-sdk/web/otp-input";

export { createOTPInputController } from "@ui-sdk/web/otp-input";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/otp-input` Light DOM parts.
 */
export const otpInputClasses = {
  root: "inline-flex items-center gap-2",
  group: "inline-flex items-center",
  slot: "relative grid size-10 place-items-center border border-border bg-background font-mono text-sm font-medium tabular-nums text-foreground first:rounded-s-md last:rounded-e-md -ms-px first:ms-0 data-[active]:z-10 data-[active]:border-ring data-[active]:outline-2 data-[active]:outline-ring data-[disabled]:opacity-50",
  separator: "inline-flex items-center justify-center text-muted-foreground",
} as const;
