/**
 * `<sc-sticky-header>` — Zero-React Light DOM sticky header with scroll elevation.
 * Toggles `data-stuck` when the target scroll container (or `window`) scrolls past `threshold` px,
 * and emits `stuckchange`.
 */
export class ScStickyHeaderElement extends HTMLElement {
  private scrollTarget: Window | HTMLElement | null = null;

  get threshold(): number {
    const parsed = Number(this.getAttribute("threshold") ?? "8");
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 8;
  }

  connectedCallback() {
    const selector = this.getAttribute("target");
    const container = selector
      ? document.querySelector<HTMLElement>(selector)
      : null;
    this.scrollTarget = container ?? window;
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

  private sync(emit: boolean) {
    const stuck = this.readScrollTop() > this.threshold;
    const wasStuck = this.hasAttribute("data-stuck");
    if (stuck === wasStuck) return;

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

  private handleScroll = () => {
    this.sync(true);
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
