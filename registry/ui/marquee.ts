/**
 * `<sc-marquee>` — Zero-React Light DOM accessible horizontal marquee.
 * Supports pause-on-hover/focus, explicit `[data-marquee-toggle]` button
 * (`aria-pressed`), `prefers-reduced-motion`, and dispatches `marqueetoggle`.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScMarqueeElement extends BaseHTMLElement {
  private paused = false;

  connectedCallback() {
    const reduced =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.setPaused(this.hasAttribute("paused") || reduced, false);
    this.addEventListener("click", this.handleClick);
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.handleClick);
  }

  setPaused(nextPaused: boolean, emit = true) {
    this.paused = nextPaused;
    this.toggleAttribute("data-paused", this.paused);

    const toggle = this.querySelector<HTMLButtonElement>(
      "[data-marquee-toggle]",
    );
    if (toggle) {
      toggle.setAttribute("aria-pressed", String(this.paused));
      const playLabel = toggle.getAttribute("data-play-label") ?? "Play";
      const pauseLabel = toggle.getAttribute("data-pause-label") ?? "Pause";
      toggle.textContent = this.paused ? playLabel : pauseLabel;
    }

    if (emit) {
      this.dispatchEvent(
        new CustomEvent("marqueetoggle", {
          bubbles: true,
          detail: { paused: this.paused },
        }),
      );
    }
  }

  private handleClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (target.closest("[data-marquee-toggle]")) {
      this.setPaused(!this.paused);
    }
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-marquee")
) {
  customElements.define("sc-marquee", ScMarqueeElement);
}

export const marqueeClasses = {
  root: "flex flex-col gap-2 text-start",
  viewport:
    "relative w-full overflow-hidden rounded-[var(--radius-md)] border border-border bg-muted/30 py-2.5",
  track: "flex w-max items-center gap-4 px-3",
} as const;
