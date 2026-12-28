/**
 * `<sc-hide-on-scroll>` — Zero-React Light DOM smart sticky header wrapper.
 * Sets `data-hidden` when scrolling down past `threshold` px (unless focus is inside),
 * and reveals immediately on scroll up. Supports an optional `target` scroll container selector.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScHideOnScrollElement extends BaseHTMLElement {
  private lastScrollTop = 0;
  private scrollTarget: Window | HTMLElement | null = null;

  get threshold(): number {
    const parsed = Number(this.getAttribute("threshold") ?? "48");
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 48;
  }

  connectedCallback() {
    const selector = this.getAttribute("target");
    const container = selector
      ? document.querySelector<HTMLElement>(selector)
      : null;
    this.scrollTarget = container ?? window;
    this.lastScrollTop = this.readScrollTop();

    this.scrollTarget.addEventListener("scroll", this.handleScroll, {
      passive: true,
    });
    this.addEventListener("focusin", this.show);
  }

  disconnectedCallback() {
    this.scrollTarget?.removeEventListener("scroll", this.handleScroll);
    this.removeEventListener("focusin", this.show);
  }

  show = () => {
    if (!this.hasAttribute("data-hidden")) return;
    this.removeAttribute("data-hidden");
    this.dispatchEvent(
      new CustomEvent("visibilitychange", {
        bubbles: true,
        detail: { hidden: false },
      }),
    );
  };

  hide = () => {
    if (this.hasAttribute("data-hidden")) return;
    this.setAttribute("data-hidden", "");
    this.dispatchEvent(
      new CustomEvent("visibilitychange", {
        bubbles: true,
        detail: { hidden: true },
      }),
    );
  };

  private readScrollTop(): number {
    if (this.scrollTarget instanceof HTMLElement) {
      return this.scrollTarget.scrollTop;
    }
    return window.scrollY || document.documentElement.scrollTop || 0;
  }

  private handleScroll = () => {
    const current = this.readScrollTop();
    const delta = current - this.lastScrollTop;
    this.lastScrollTop = current;

    if (current <= this.threshold || delta < 0) {
      this.show();
    } else if (delta > 0 && !this.matches(":focus-within")) {
      this.hide();
    }
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-hide-on-scroll")
) {
  customElements.define("sc-hide-on-scroll", ScHideOnScrollElement);
}

export const hideOnScrollClasses = {
  root: "sticky top-0 z-10 block transition-transform duration-200",
} as const;
