/**
 * `<sc-inline-validation>` — Zero-React Light DOM zero-CLS field validation disclosure.
 * Animates open/closed using CSS grid-template-rows without shoving form controls.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScInlineValidationElement extends BaseHTMLElement {
  private inner: HTMLDivElement | null = null;

  static get observedAttributes(): string[] {
    return ["message", "state"];
  }

  connectedCallback() {
    this.setAttribute("role", "alert");
    this.setAttribute("aria-live", "polite");
    this.style.display = "grid";
    this.style.transition =
      "grid-template-rows 180ms cubic-bezier(0.22, 1, 0.36, 1), opacity 160ms ease";
    if (!this.inner) {
      this.inner = document.createElement("div");
      this.inner.style.overflow = "hidden";
      if (this.textContent?.trim()) {
        this.inner.textContent = this.textContent.trim();
        this.textContent = "";
      }
      this.appendChild(this.inner);
    }
    this.sync();
  }

  attributeChangedCallback() {
    this.sync();
  }

  public setMessage(
    message: string,
    state: "error" | "ok" | "hint" = "error",
  ): void {
    if (!message) {
      this.removeAttribute("message");
      this.removeAttribute("state");
    } else {
      this.setAttribute("state", state);
      this.setAttribute("message", message);
    }
  }

  private sync(): void {
    if (!this.inner) return;
    const msg = this.getAttribute("message") ?? "";
    const open = msg.length > 0;
    this.inner.textContent = msg;
    this.style.gridTemplateRows = open ? "1fr" : "0fr";
    this.style.opacity = open ? "1" : "0";
    this.toggleAttribute("data-open", open);
  }
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-inline-validation")
) {
  customElements.define("sc-inline-validation", ScInlineValidationElement);
}

export const inlineValidationClasses = {
  root: "text-xs leading-snug text-destructive data-[state=ok]:text-emerald-600 data-[state=hint]:text-muted-foreground",
} as const;
