/**
 * `<sc-sticky-header>` — Zero-React Light DOM sticky header with scroll elevation
 * and optional hide-on-scroll behavior (`behavior="hide"` or `data-sticky-behavior="hide"`).
 * Toggles `data-stuck` + `is-scrolled` when scrolled past `threshold` px,
 * toggles `data-hidden` + `is-hidden` when scrolling down past `hide-threshold` px,
 * and emits `stuckchange`.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScStickyHeaderElement extends BaseHTMLElement {
  private scrollTarget: Window | HTMLElement | null = null;
  private lastY = 0;
  private ticking = false;

  get threshold(): number {
    const parsed = Number(this.getAttribute("threshold") ?? "8");
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 8;
  }

  get hideThreshold(): number {
    const parsed = Number(this.getAttribute("hide-threshold") ?? "80");
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 80;
  }

  connectedCallback() {
    const selector = this.getAttribute("target");
    const container = selector
      ? document.querySelector<HTMLElement>(selector)
      : null;
    this.scrollTarget = container ?? window;
    this.lastY = this.readScrollTop();
    this.scrollTarget.addEventListener("scroll", this.handleScroll, {
      passive: true,
    });
    this.sync(false);
  }

  disconnectedCallback() {
    this.scrollTarget?.removeEventListener("scroll", this.handleScroll);
  }

  private readScrollTop(): number {
    if (this.scrollTarget instanceof HTMLElement) {
      return this.scrollTarget.scrollTop;
    }
    return window.scrollY || document.documentElement.scrollTop || 0;
  }

  private shouldHideOnScroll(): boolean {
    const beh =
      this.getAttribute("behavior") ??
      this.getAttribute("data-sticky-behavior") ??
      "";
    return beh === "hide";
  }

  private sync(emit: boolean) {
    const currentY = this.readScrollTop();
    const stuck = currentY > this.threshold;
    const wasStuck = this.hasAttribute("data-stuck");

    this.classList.toggle("is-scrolled", stuck);
    if (stuck !== wasStuck) {
      if (stuck) {
        this.setAttribute("data-stuck", "");
      } else {
        this.removeAttribute("data-stuck");
      }
      if (emit) {
        this.dispatchEvent(
          new CustomEvent("stuckchange", {
            bubbles: true,
            detail: { stuck },
          }),
        );
      }
    }

    if (this.shouldHideOnScroll()) {
      const scrollingDown =
        currentY > this.lastY && currentY > this.hideThreshold;
      this.classList.toggle("is-hidden", scrollingDown);
      if (scrollingDown) {
        this.setAttribute("data-hidden", "");
      } else {
        this.removeAttribute("data-hidden");
      }
    }

    this.lastY = currentY;
  }

  private handleScroll = () => {
    if (this.ticking) return;
    this.ticking = true;
    window.requestAnimationFrame(() => {
      this.ticking = false;
      this.sync(true);
    });
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-sticky-header")
) {
  customElements.define("sc-sticky-header", ScStickyHeaderElement);
}

export const stickyHeaderClasses = {
  root: "sticky top-0 z-10 block transition-shadow duration-200",
} as const;
