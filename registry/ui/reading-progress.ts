/**
 * `<sc-reading-progress>` — Zero-React Light DOM scroll progress indicator.
 * Updates `--sc-progress` (0%..100%) and `aria-valuenow` as the page scrolls.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScReadingProgressElement extends BaseHTMLElement {
  connectedCallback() {
    if (!this.hasAttribute("role")) {
      this.setAttribute("role", "progressbar");
    }
    this.setAttribute("aria-valuemin", "0");
    this.setAttribute("aria-valuemax", "100");
    if (!this.hasAttribute("aria-label")) {
      this.setAttribute("aria-label", "Reading progress");
    }
    this.sync();
    window.addEventListener("scroll", this.handleScroll, { passive: true });
    window.addEventListener("resize", this.handleScroll, { passive: true });
  }

  disconnectedCallback() {
    window.removeEventListener("scroll", this.handleScroll);
    window.removeEventListener("resize", this.handleScroll);
  }

  private sync() {
    const doc = document.documentElement;
    const maxScroll = Math.max(0, doc.scrollHeight - window.innerHeight);
    const pct =
      maxScroll > 0
        ? Math.min(
            100,
            Math.max(0, Math.round((window.scrollY / maxScroll) * 100)),
          )
        : 0;
    this.style.setProperty("--sc-progress", `${pct}%`);
    this.setAttribute("aria-valuenow", String(pct));
  }

  private handleScroll = () => {
    this.sync();
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-reading-progress")
) {
  customElements.define("sc-reading-progress", ScReadingProgressElement);
}

export const readingProgressClasses = {
  root: "block h-1.5 w-full overflow-hidden rounded-full bg-secondary",
  bar: "block h-full w-[var(--sc-progress,0%)] rounded-full bg-primary transition-[width] duration-100 ease-out",
} as const;
