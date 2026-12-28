/**
 * `<sc-command-bar>` — Zero-React Light DOM floating bulk-action / selection command bar.
 * Opens automatically when `count > 0`, displays selected count, dispatches `commandaction`,
 * and clears selection on `[data-command-clear]` or Escape.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScCommandBarElement extends BaseHTMLElement {
  static observedAttributes = ["count", "always-visible"];

  connectedCallback() {
    this.addEventListener("click", this.handleClick);
    this.addEventListener("keydown", this.handleKeydown);
    this.sync();
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.handleClick);
    this.removeEventListener("keydown", this.handleKeydown);
  }

  attributeChangedCallback() {
    if (this.isConnected) {
      this.sync();
    }
  }

  get count(): number {
    const parsed = Number(this.getAttribute("count") ?? "0");
    return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : 0;
  }

  set count(next: number) {
    const safe = Number.isFinite(next) && next > 0 ? Math.floor(next) : 0;
    this.setAttribute("count", String(safe));
    this.sync();
  }

  clear() {
    this.count = 0;
    this.dispatchEvent(
      new CustomEvent("commandclear", {
        bubbles: true,
        detail: { count: 0 },
      }),
    );
  }

  private sync() {
    const count = this.count;
    const visible = count > 0 || this.hasAttribute("always-visible");
    this.hidden = !visible;

    if (count > 0) {
      this.setAttribute("data-open", "");
    } else {
      this.removeAttribute("data-open");
    }

    const badge = this.querySelector<HTMLElement>("[data-command-count]");
    if (badge) {
      badge.textContent = `${count} selected`;
    }
  }

  private handleClick = (event: Event) => {
    const target = event.target as HTMLElement | null;
    if (!target) return;

    if (target.closest("[data-command-clear]")) {
      this.clear();
      return;
    }

    const actionBtn = target.closest<HTMLElement>("[data-command-action]");
    if (actionBtn) {
      const action = actionBtn.getAttribute("data-command-action") ?? "";
      this.dispatchEvent(
        new CustomEvent("commandaction", {
          bubbles: true,
          detail: { action, count: this.count },
        }),
      );
    }
  };

  private handleKeydown = (event: KeyboardEvent) => {
    if (event.key === "Escape" && this.count > 0) {
      event.preventDefault();
      this.clear();
    }
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-command-bar")
) {
  customElements.define("sc-command-bar", ScCommandBarElement);
}

export const commandBarClasses = {
  root: "flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-card px-3.5 py-2.5 text-card-foreground shadow-md",
} as const;
