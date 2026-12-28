/**
 * `<sc-floating-label>` — Zero-React Light DOM progressive-enhancement floating label field.
 * Tracks `data-filled` and `data-focused` on its native Light DOM `<input>`, `<textarea>`,
 * or `<select>` while preserving native `<label for>` accessibility.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScFloatingLabelElement extends BaseHTMLElement {
  connectedCallback() {
    this.sync();
    this.addEventListener("input", this.sync);
    this.addEventListener("change", this.sync);
    this.addEventListener("focusin", this.handleFocusIn);
    this.addEventListener("focusout", this.handleFocusOut);
  }

  disconnectedCallback() {
    this.removeEventListener("input", this.sync);
    this.removeEventListener("change", this.sync);
    this.removeEventListener("focusin", this.handleFocusIn);
    this.removeEventListener("focusout", this.handleFocusOut);
  }

  private getControl():
    HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null {
    return this.querySelector<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >("input, textarea, select");
  }

  private sync = () => {
    const control = this.getControl();
    const hasValue = Boolean(control && control.value.trim().length > 0);
    this.toggleAttribute("data-filled", hasValue);
  };

  private handleFocusIn = () => {
    this.setAttribute("data-focused", "");
    this.sync();
  };

  private handleFocusOut = () => {
    this.removeAttribute("data-focused");
    this.sync();
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-floating-label")
) {
  customElements.define("sc-floating-label", ScFloatingLabelElement);
}

export const floatingLabelClasses = {
  root: "relative block w-full text-start",
  input:
    "peer block w-full rounded-[var(--radius-control)] border border-border bg-background px-3 pt-5 pb-1.5 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-ring",
  label:
    "pointer-events-none absolute start-3 top-3.5 text-xs text-muted-foreground transition-all",
} as const;
