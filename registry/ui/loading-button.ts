/**
 * `<sc-loading-button>` — Zero-React Light DOM async loading button wrapper.
 * Manages `loading` attribute/property, `aria-busy`, disables the inner button while
 * active to prevent duplicate submits, and optionally auto-resets via `auto-reset` ms.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScLoadingButtonElement extends BaseHTMLElement {
  static observedAttributes = ["loading"];

  private idleLabel = "";
  private timer: ReturnType<typeof setTimeout> | null = null;

  get loading(): boolean {
    return this.hasAttribute("loading");
  }

  set loading(value: boolean) {
    this.toggleAttribute("loading", value);
  }

  connectedCallback() {
    const btn = this.getButton();
    if (btn && !this.idleLabel) {
      this.idleLabel = btn.textContent?.trim() ?? "Submit";
    }
    this.sync();
    this.addEventListener("click", this.handleClick);
  }

  disconnectedCallback() {
    this.clearTimer();
    this.removeEventListener("click", this.handleClick);
  }

  attributeChangedCallback() {
    this.sync();
  }

  private getButton(): HTMLButtonElement | null {
    return this.querySelector<HTMLButtonElement>("button");
  }

  private clearTimer() {
    if (this.timer !== null) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  private sync() {
    const btn = this.getButton();
    if (!btn) return;
    const isLoading = this.loading;
    btn.disabled = isLoading;
    btn.setAttribute("aria-busy", String(isLoading));
    const loadingLabel = this.getAttribute("loading-label") ?? "Loading…";
    btn.textContent = isLoading ? loadingLabel : this.idleLabel;
  }

  private handleClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element) || !target.closest("button")) return;
    if (this.loading) return;

    const autoReset = Number(this.getAttribute("auto-reset") ?? "0");
    if (autoReset > 0) {
      this.loading = true;
      this.clearTimer();
      this.timer = setTimeout(() => {
        this.loading = false;
        this.dispatchEvent(new CustomEvent("loadcomplete", { bubbles: true }));
      }, autoReset);
    }
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-loading-button")
) {
  customElements.define("sc-loading-button", ScLoadingButtonElement);
}

export const loadingButtonClasses = {
  root: "inline-flex items-center",
} as const;
