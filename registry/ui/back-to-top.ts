/**
 * `<sc-back-to-top>` — Zero-React Light DOM scroll-to-top control.
 * Reveals when `window.scrollY >= threshold` (default 300) and scrolls to top on click
 * (respecting `prefers-reduced-motion`).
 */
import { BaseHTMLElement } from "../lib/element";
export class ScBackToTopElement extends BaseHTMLElement {
  connectedCallback() {
    this.sync();
    window.addEventListener("scroll", this.handleScroll, { passive: true });
    this.addEventListener("click", this.handleClick);
  }

  disconnectedCallback() {
    window.removeEventListener("scroll", this.handleScroll);
    this.removeEventListener("click", this.handleClick);
  }

  private getThreshold(): number {
    const raw = Number(this.getAttribute("threshold") ?? "300");
    return Number.isFinite(raw) ? raw : 300;
  }

  private sync() {
    const visible = window.scrollY >= this.getThreshold();
    this.toggleAttribute("data-visible", visible);
    if (!this.hasAttribute("always-visible")) {
      this.hidden = !visible;
    }
  }

  private handleScroll = () => {
    this.sync();
  };

  private handleClick = (event: Event) => {
    const btn = this.querySelector("button");
    if (btn && event.target instanceof Node && !btn.contains(event.target)) {
      return;
    }
    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    this.dispatchEvent(new CustomEvent("scrolltop", { bubbles: true }));
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-back-to-top")
) {
  customElements.define("sc-back-to-top", ScBackToTopElement);
}

export const backToTopClasses = {
  root: "inline-flex items-center",
  floating: "fixed bottom-4 end-4 z-40",
} as const;
