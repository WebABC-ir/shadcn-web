/**
 * `<sc-scroll-shadow>` — Zero-React Light DOM scroll edge-shadow wrapper.
 * Automatically toggles `data-shadow-start` and `data-shadow-end` on scroll
 * for both horizontal (LTR & RTL) and vertical containers.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScScrollShadowElement extends BaseHTMLElement {
  private resizeObserver: ResizeObserver | null = null;

  get orientation(): "horizontal" | "vertical" {
    return this.getAttribute("orientation") === "vertical"
      ? "vertical"
      : "horizontal";
  }

  get viewport(): HTMLElement | null {
    return this.querySelector<HTMLElement>("[data-scroll-viewport]");
  }

  connectedCallback() {
    const vp = this.viewport;
    if (!vp) return;
    if (!vp.hasAttribute("tabindex")) {
      vp.setAttribute("tabindex", "0");
    }
    if (!vp.hasAttribute("role")) {
      vp.setAttribute("role", "region");
    }
    vp.addEventListener("scroll", this.sync, { passive: true });
    if (typeof ResizeObserver !== "undefined") {
      this.resizeObserver = new ResizeObserver(() => this.sync());
      this.resizeObserver.observe(vp);
    }
    this.sync();
  }

  disconnectedCallback() {
    this.viewport?.removeEventListener("scroll", this.sync);
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
  }

  sync = () => {
    const vp = this.viewport;
    if (!vp) return;

    let hasStart: boolean;
    let hasEnd: boolean;

    if (this.orientation === "vertical") {
      const maxScroll = Math.max(0, vp.scrollHeight - vp.clientHeight);
      hasStart = vp.scrollTop > 2;
      hasEnd = maxScroll - vp.scrollTop > 2;
    } else {
      const maxScroll = Math.max(0, vp.scrollWidth - vp.clientWidth);
      const offset = Math.abs(vp.scrollLeft);
      hasStart = offset > 2;
      hasEnd = maxScroll - offset > 2;
    }

    if (hasStart) {
      this.setAttribute("data-shadow-start", "");
    } else {
      this.removeAttribute("data-shadow-start");
    }

    if (hasEnd) {
      this.setAttribute("data-shadow-end", "");
    } else {
      this.removeAttribute("data-shadow-end");
    }
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-scroll-shadow")
) {
  customElements.define("sc-scroll-shadow", ScScrollShadowElement);
}

export const scrollShadowClasses = {
  root: "relative block overflow-hidden",
  viewport:
    "overflow-x-auto focus-visible:outline-2 focus-visible:outline-ring",
} as const;
