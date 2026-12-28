/**
 * `<sc-new-items-pill>` — Zero-React Light DOM incoming feed/notification pill.
 * Tracks `count` attribute/property, hides when count is 0, updates `[data-pill-label]`,
 * and dispatches `revealitems` (resetting count to 0) when activated.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScNewItemsPillElement extends BaseHTMLElement {
  static observedAttributes = ["count"];

  get count(): number {
    return Math.max(0, Number(this.getAttribute("count") ?? "0"));
  }

  set count(value: number) {
    this.setAttribute("count", String(Math.max(0, Math.floor(value))));
  }

  connectedCallback() {
    if (!this.hasAttribute("aria-live")) {
      this.setAttribute("aria-live", "polite");
    }
    this.sync();
    this.addEventListener("click", this.handleClick);
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.handleClick);
  }

  attributeChangedCallback() {
    this.sync();
  }

  private sync() {
    const n = this.count;
    this.hidden = n <= 0;
    const labelEl = this.querySelector<HTMLElement>("[data-pill-label]");
    if (labelEl) {
      const singular = this.getAttribute("singular") ?? "new item";
      const plural = this.getAttribute("plural") ?? "new items";
      labelEl.textContent = `${n} ${n === 1 ? singular : plural}`;
    }
  }

  private handleClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element) || !target.closest("button")) return;
    const revealed = this.count;
    this.count = 0;
    this.dispatchEvent(
      new CustomEvent("revealitems", {
        bubbles: true,
        detail: { count: revealed },
      }),
    );
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-new-items-pill")
) {
  customElements.define("sc-new-items-pill", ScNewItemsPillElement);
}

export const newItemsPillClasses = {
  root: "inline-flex items-center",
  button:
    "inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground shadow-[var(--popover-shadow)] transition-opacity hover:opacity-90",
} as const;
