/**
 * `<sc-snap-carousel>` — Zero-React Light DOM CSS scroll-snap carousel.
 * Supports logical inline scroll-snap (LTR & RTL), `[data-snap-prev]` / `[data-snap-next]` buttons,
 * `[data-snap-dot]` indicators, and `slidechange` events.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScSnapCarouselElement extends BaseHTMLElement {
  private activeIndex = 0;

  connectedCallback() {
    this.addEventListener("click", this.handleClick);
    const track = this.track;
    if (track) {
      if (!track.hasAttribute("tabindex")) {
        track.setAttribute("tabindex", "0");
      }
      if (!track.hasAttribute("role")) {
        track.setAttribute("role", "region");
      }
      track.addEventListener("keydown", this.handleKeydown);
    }
    this.sync(0, false);
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.handleClick);
    this.track?.removeEventListener("keydown", this.handleKeydown);
  }

  get track(): HTMLElement | null {
    return this.querySelector<HTMLElement>("[data-snap-track]");
  }

  get slides(): HTMLElement[] {
    return Array.from(this.querySelectorAll<HTMLElement>("[data-snap-slide]"));
  }

  get dots(): HTMLButtonElement[] {
    return Array.from(
      this.querySelectorAll<HTMLButtonElement>("[data-snap-dot]"),
    );
  }

  get index(): number {
    return this.activeIndex;
  }

  goTo(nextIndex: number) {
    const slides = this.slides;
    if (slides.length === 0) return;
    const clamped = Math.max(0, Math.min(slides.length - 1, nextIndex));
    this.sync(clamped, true);
  }

  private sync(index: number, emit: boolean) {
    const slides = this.slides;
    const total = slides.length;
    if (total === 0) return;

    this.activeIndex = index;
    this.setAttribute("data-index", String(index));

    slides.forEach((slide, i) => {
      if (i === index) {
        slide.setAttribute("data-active", "");
        slide.setAttribute("aria-current", "true");
      } else {
        slide.removeAttribute("data-active");
        slide.removeAttribute("aria-current");
      }
    });

    this.dots.forEach((dot, i) => {
      if (i === index) {
        dot.setAttribute("data-active", "");
        dot.setAttribute("aria-current", "true");
      } else {
        dot.removeAttribute("data-active");
        dot.removeAttribute("aria-current");
      }
    });

    const prevBtn = this.querySelector<HTMLButtonElement>("[data-snap-prev]");
    const nextBtn = this.querySelector<HTMLButtonElement>("[data-snap-next]");
    if (prevBtn) prevBtn.disabled = index <= 0;
    if (nextBtn) nextBtn.disabled = index >= total - 1;

    const status = this.querySelector<HTMLElement>("[data-snap-status]");
    if (status) {
      status.textContent = `${index + 1} / ${total}`;
    }

    const track = this.track;
    const targetSlide = slides[index];
    if (track && targetSlide && emit) {
      const isRtl = getComputedStyle(track).direction === "rtl";
      const offset = isRtl
        ? -(
            track.scrollWidth -
            targetSlide.offsetLeft -
            targetSlide.offsetWidth
          )
        : targetSlide.offsetLeft;
      if (typeof track.scrollTo === "function") {
        track.scrollTo({
          left: offset,
          behavior: "smooth",
        });
      }
    }

    if (emit) {
      this.dispatchEvent(
        new CustomEvent("slidechange", {
          bubbles: true,
          detail: { index, total },
        }),
      );
    }
  }

  private scrollTrackByStep(dir: -1 | 1) {
    const track = this.track;
    if (!track || typeof track.scrollBy !== "function") return;
    const isRtl = getComputedStyle(track).direction === "rtl";
    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const step =
      Math.max(240, track.clientWidth * 0.75) * dir * (isRtl ? -1 : 1);
    track.scrollBy({ left: step, behavior: reduced ? "auto" : "smooth" });
  }

  private handleClick = (event: Event) => {
    const target = event.target as HTMLElement | null;
    if (!target) return;

    if (target.closest("[data-snap-prev]")) {
      if (this.slides.length === 0) {
        this.scrollTrackByStep(-1);
      } else {
        this.goTo(this.activeIndex - 1);
      }
      return;
    }
    if (target.closest("[data-snap-next]")) {
      if (this.slides.length === 0) {
        this.scrollTrackByStep(1);
      } else {
        this.goTo(this.activeIndex + 1);
      }
      return;
    }
    const dot = target.closest<HTMLButtonElement>("[data-snap-dot]");
    if (dot) {
      const idx = Number(dot.getAttribute("data-snap-dot"));
      if (Number.isFinite(idx)) {
        this.goTo(idx);
      }
    }
  };

  private handleKeydown = (event: KeyboardEvent) => {
    const isRtl = getComputedStyle(this).direction === "rtl";
    if (event.key === "ArrowRight") {
      event.preventDefault();
      this.goTo(this.activeIndex + (isRtl ? -1 : 1));
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      this.goTo(this.activeIndex + (isRtl ? 1 : -1));
    } else if (event.key === "Home") {
      event.preventDefault();
      this.goTo(0);
    } else if (event.key === "End") {
      event.preventDefault();
      this.goTo(this.slides.length - 1);
    }
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-snap-carousel")
) {
  customElements.define("sc-snap-carousel", ScSnapCarouselElement);
}

export const snapCarouselClasses = {
  root: "flex flex-col gap-3 text-start",
  track:
    "flex snap-x snap-mandatory gap-3 overflow-x-auto rounded-md focus-visible:outline-2 focus-visible:outline-ring",
  slide: "min-w-full shrink-0 snap-start",
} as const;
