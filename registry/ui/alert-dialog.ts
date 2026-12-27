import "@ui-sdk/web/alert-dialog";
export {
  confirm,
  createAlertDialogController,
  createConfirm,
} from "@ui-sdk/web/alert-dialog";

/**
 * Tailwind CSS v4 class presets for `@ui-sdk/web/alert-dialog` Light DOM parts.
 * Always put `hidden` on `<ui-alert-dialog-backdrop>` and `<ui-alert-dialog-content>`
 * in initial HTML to prevent FOUC before custom elements upgrade.
 */
export const alertDialogClasses = {
  backdrop:
    "fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity data-[starting-style]:opacity-0 data-[ending-style]:opacity-0",
  content:
    "fixed start-1/2 top-1/2 w-[min(calc(100vw-2rem),28rem)] -translate-x-1/2 rtl:translate-x-1/2 -translate-y-1/2 rounded-lg border border-border bg-background p-6 text-start text-foreground shadow-lg outline-none transition-[opacity,scale] duration-150 data-[starting-style]:scale-96 data-[starting-style]:opacity-0 data-[ending-style]:scale-96 data-[ending-style]:opacity-0 motion-reduce:transition-none",
  title: "text-lg font-semibold leading-none tracking-tight",
  description: "mt-2 text-sm text-muted-foreground",
  footer: "mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
  shortcut: "ms-auto text-xs tracking-widest text-muted-foreground",
} as const;
