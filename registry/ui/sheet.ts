/**
 * `<sc-sheet>` — Zero-React Light DOM accessible off-canvas sheet / drawer.
 * Supports decoupled remote triggers (`[data-sheet-open="<id>"]`,
 * `[data-bc-sheet-open="<id>"]`, `[data-bc-mobile-drawer-open="<id>"]`),
 * close buttons (`[data-sheet-close]`, `[data-bc-sheet-close]`), backdrop click,
 * Tab focus trapping, Escape dismissal, scroll lock, and trigger focus restoration.
 */
import { BaseHTMLElement } from "../lib/element";
const FOCUSABLE_SELECTOR =
  'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

let delegationBound = false;

function syncBodyScrollLock() {
  const hasOpen = Boolean(
    document.querySelector(
      'sc-sheet[data-state="open"], .bc-sheet[data-state="open"]',
    ),
  );
  document.documentElement.style.overflow = hasOpen ? "hidden" : "";
}

function bindGlobalSheetDelegation() {
  if (delegationBound || typeof document === "undefined") return;
  delegationBound = true;

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const opener = target.closest<HTMLElement>(
      "[data-sheet-open], [data-bc-sheet-open], [data-bc-mobile-drawer-open]",
    );
    if (opener) {
      const targetId =
        opener.getAttribute("data-sheet-open") ??
        opener.getAttribute("data-bc-sheet-open") ??
        opener.getAttribute("data-bc-mobile-drawer-open");
      if (!targetId) return;
      const sheet = document.getElementById(targetId);
      if (sheet instanceof ScSheetElement) {
        sheet.open(opener);
      }
      return;
    }

    const closer = target.closest("[data-sheet-close], [data-bc-sheet-close]");
    if (closer) {
      const sheet = closer.closest("sc-sheet");
      if (sheet instanceof ScSheetElement) {
        sheet.close();
      }
      return;
    }

    if (
      target.hasAttribute("data-sheet-backdrop") ||
      target.classList.contains("bc-sheet__backdrop")
    ) {
      const sheet = target.closest("sc-sheet");
      if (sheet instanceof ScSheetElement) {
        sheet.close();
      }
    }
  });

  document.addEventListener("keydown", (event) => {
    const openSheets = Array.from(
      document.querySelectorAll<ScSheetElement>('sc-sheet[data-state="open"]'),
    );
    if (openSheets.length === 0) return;
    const activeSheet = openSheets[openSheets.length - 1];

    if (event.key === "Escape") {
      event.preventDefault();
      activeSheet.close();
      return;
    }

    if (event.key === "Tab") {
      const nodes = Array.from(
        activeSheet.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter((el) => el.offsetParent !== null);
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
}

export class ScSheetElement extends BaseHTMLElement {
  private lastTrigger: HTMLElement | null = null;

  connectedCallback() {
    bindGlobalSheetDelegation();
    if (!this.hasAttribute("data-state")) {
      this.setAttribute("data-state", "closed");
    }
    if (!this.hasAttribute("role")) {
      this.setAttribute("role", "dialog");
    }
    if (!this.hasAttribute("aria-modal")) {
      this.setAttribute("aria-modal", "true");
    }
  }

  disconnectedCallback() {
    if (this.getAttribute("data-state") === "open") {
      this.setAttribute("data-state", "closed");
      syncBodyScrollLock();
    }
  }

  open(trigger?: HTMLElement | null) {
    if (trigger) {
      this.lastTrigger = trigger;
      trigger.setAttribute("aria-expanded", "true");
    }
    this.setAttribute("data-state", "open");
    syncBodyScrollLock();
    const focusTarget =
      this.querySelector<HTMLElement>(
        "[data-sheet-close], [data-bc-sheet-close]",
      ) ?? this.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
    focusTarget?.focus();
    this.dispatchEvent(new CustomEvent("sheetopen", { bubbles: true }));
  }

  close() {
    this.setAttribute("data-state", "closed");
    syncBodyScrollLock();
    if (this.lastTrigger) {
      this.lastTrigger.setAttribute("aria-expanded", "false");
      this.lastTrigger.focus();
      this.lastTrigger = null;
    }
    this.dispatchEvent(new CustomEvent("sheetclose", { bubbles: true }));
  }
}

if (typeof customElements !== "undefined" && !customElements.get("sc-sheet")) {
  customElements.define("sc-sheet", ScSheetElement);
}

bindGlobalSheetDelegation();

export const sheetClasses = {
  root: "fixed inset-0 z-50 hidden data-[state=open]:block",
  backdrop: "fixed inset-0 bg-black/50 backdrop-blur-xs",
  panel:
    "fixed inset-y-0 inset-e-0 z-50 flex w-full max-w-sm flex-col border-s border-border bg-background text-start text-foreground shadow-lg",
} as const;
