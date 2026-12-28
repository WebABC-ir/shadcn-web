/**
 * `<sc-counter>` — Zero-React Light DOM animated stat counter.
 * Counts from `from` (default 0) to `to` over `duration` ms once visible,
 * respecting `prefers-reduced-motion`.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScCounterElement extends BaseHTMLElement {
  private observer: IntersectionObserver | null = null;
  private rafId: number | null = null;
  private started = false;

  connectedCallback() {
    const to = Number(this.getAttribute("to") ?? "0");
    if (this.prefersReducedMotion()) {
      this.renderValue(to);
      return;
    }

    if (typeof IntersectionObserver !== "undefined") {
      this.observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            this.observer?.disconnect();
            this.observer = null;
            this.start();
          }
        },
        { threshold: 0.1 },
      );
      this.observer.observe(this);
    } else {
      this.start();
    }
  }

  disconnectedCallback() {
    this.observer?.disconnect();
    this.observer = null;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private prefersReducedMotion(): boolean {
    return (
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  private renderValue(value: number) {
    const prefix = this.getAttribute("prefix") ?? "";
    const suffix = this.getAttribute("suffix") ?? "";
    const target = this.querySelector<HTMLElement>("[data-value]") ?? this;
    target.textContent = `${prefix}${Math.round(value).toLocaleString()}${suffix}`;
  }

  private start() {
    if (this.started) return;
    this.started = true;

    const from = Number(this.getAttribute("from") ?? "0");
    const to = Number(this.getAttribute("to") ?? "0");
    const duration = Math.max(
      0,
      Number(this.getAttribute("duration") ?? "600"),
    );

    if (duration === 0 || from === to) {
      this.renderValue(to);
      return;
    }

    const startTime = performance.now();
    const step = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - (1 - progress) ** 3;
      this.renderValue(from + (to - from) * eased);
      if (progress < 1) {
        this.rafId = requestAnimationFrame(step);
      } else {
        this.rafId = null;
      }
    };
    this.rafId = requestAnimationFrame(step);
  }
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-counter")
) {
  customElements.define("sc-counter", ScCounterElement);
}

export const counterClasses = {
  root: "inline-flex items-baseline font-mono font-semibold tabular-nums text-foreground",
} as const;
