/**
 * `<sc-copy-button>` — Zero-React, Light DOM clipboard copy custom element.
 * Copies `value` attribute or text from a `target` CSS selector, sets `data-copied`,
 * and dispatches a `copy` CustomEvent.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScCopyButtonElement extends BaseHTMLElement {
  private timer: ReturnType<typeof setTimeout> | null = null;
  private defaultLabel: string | null = null;

  connectedCallback() {
    this.addEventListener("click", this.handleClick);
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.handleClick);
    if (this.timer !== null) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  private getButton(): HTMLButtonElement | null {
    return this.querySelector("button");
  }

  private resolveText(): string {
    const direct = this.getAttribute("value");
    if (direct !== null) return direct;
    const selector = this.getAttribute("target");
    if (selector) {
      const el = document.querySelector(selector);
      if (el) return (el.textContent ?? "").trim();
    }
    return "";
  }

  private handleClick = async (event: Event) => {
    const btn = this.getButton();
    if (btn && event.target instanceof Node && !btn.contains(event.target)) {
      return;
    }
    const text = this.resolveText();
    if (!text) return;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      }
    } catch {
      // Clipboard API may be blocked in insecure contexts; still reflect state for UX.
    }

    const copiedLabel = this.getAttribute("copied-label") ?? "Copied";
    const duration = Number(this.getAttribute("duration") ?? "2000");

    const labelTarget =
      btn?.querySelector<HTMLElement>("[data-copy-label]") ?? btn;
    if (labelTarget) {
      if (this.defaultLabel === null) {
        this.defaultLabel = labelTarget.textContent;
      }
      labelTarget.textContent = copiedLabel;
    }
    this.setAttribute("data-copied", "");

    this.dispatchEvent(
      new CustomEvent("copy", {
        bubbles: true,
        detail: { value: text },
      }),
    );

    if (this.timer !== null) clearTimeout(this.timer);
    this.timer = setTimeout(
      () => {
        this.removeAttribute("data-copied");
        if (labelTarget && this.defaultLabel !== null) {
          labelTarget.textContent = this.defaultLabel;
        }
        this.timer = null;
      },
      Number.isFinite(duration) ? duration : 2000,
    );
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-copy-button")
) {
  customElements.define("sc-copy-button", ScCopyButtonElement);
}

export const copyButtonClasses = {
  root: "inline-flex items-center",
  button:
    "inline-flex h-[var(--control-height-sm)] items-center justify-center gap-1.5 rounded-[var(--radius-control)] border border-border bg-background px-2.5 text-xs font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
} as const;
