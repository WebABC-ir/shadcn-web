/**
 * `<sc-confirm-button>` — Zero-React Light DOM two-step inline confirmation button.
 * First click arms `data-confirming` with `confirm-label` (auto-resets after `timeout` ms);
 * second click dispatches `confirmed` and resets.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScConfirmButtonElement extends BaseHTMLElement {
  private armed = false;
  private defaultLabel = "";
  private timer: ReturnType<typeof setTimeout> | null = null;

  connectedCallback() {
    const btn = this.getButton();
    if (btn) {
      this.defaultLabel = btn.textContent?.trim() ?? "Delete";
    }
    this.addEventListener("click", this.handleClick);
  }

  disconnectedCallback() {
    this.clearTimer();
    this.removeEventListener("click", this.handleClick);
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

  reset() {
    this.clearTimer();
    this.armed = false;
    this.removeAttribute("data-confirming");
    const btn = this.getButton();
    if (btn) {
      btn.textContent = this.defaultLabel;
    }
  }

  private handleClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element) || !target.closest("button")) return;

    const btn = this.getButton();
    if (!btn) return;

    if (!this.armed) {
      this.armed = true;
      this.setAttribute("data-confirming", "");
      btn.textContent =
        this.getAttribute("confirm-label") ?? "Click again to confirm";
      const timeout = Number(this.getAttribute("timeout") ?? "3000");
      this.clearTimer();
      this.timer = setTimeout(
        () => this.reset(),
        Number.isFinite(timeout) ? timeout : 3000,
      );
      return;
    }

    this.reset();
    this.dispatchEvent(
      new CustomEvent("confirmed", {
        bubbles: true,
        detail: { value: this.getAttribute("value") ?? "" },
      }),
    );
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-confirm-button")
) {
  customElements.define("sc-confirm-button", ScConfirmButtonElement);
}

export const confirmButtonClasses = {
  root: "inline-flex items-center",
} as const;
