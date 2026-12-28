/**
 * `<sc-content-slider>` — Zero-React Light DOM multi-slide content carousel.
 * Supports `slides-per-view` (`data-spv`), `loop` (`data-loop`), `autoplay` ms
 * (`data-autoplay`) with `prefers-reduced-motion` guard, hover/focus/visibility/
 * IntersectionObserver pause, auto-generated dots (`[data-slider-dots]`), live
 * counter (`[data-slider-counter]`), pointer swipe, and RTL-aware keyboard nav.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScContentSliderElement extends BaseHTMLElement {
  private index = 0;
  private maxIndex = 0;
  private spv = 1;
  private loop = false;
  private autoplayMs = 0;
  private timer: ReturnType<typeof setInterval> | null = null;
  private inView = true;
  private paused = false;
  private startX = 0;
  private observer: IntersectionObserver | null = null;

  connectedCallback() {
    const track = this.getTrack();
    if (!track) return;

    const total = track.children.length;
    if (total <= 1) return;

    const reduced =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    this.spv = Math.max(
      1,
      Number.parseInt(
        this.getAttribute("slides-per-view") ??
          this.getAttribute("data-spv") ??
          "1",
        10,
      ) || 1,
    );
    this.loop =
      this.hasAttribute("loop") || this.getAttribute("data-loop") === "1";
    const rawAutoplay = Number.parseInt(
      this.getAttribute("autoplay") ??
        this.getAttribute("data-autoplay") ??
        "0",
      10,
    );
    this.autoplayMs = reduced ? 0 : Math.max(0, rawAutoplay || 0);
    this.maxIndex = Math.max(0, total - this.spv);
    this.index = 0;

    this.buildDots();
    this.addEventListener("click", this.handleClick);
    this.addEventListener("keydown", this.handleKeyDown);
    track.addEventListener("pointerdown", this.handlePointerDown);
    track.addEventListener("pointerup", this.handlePointerUp);

    if (this.autoplayMs > 0) {
      this.addEventListener("mouseenter", this.handlePause);
      this.addEventListener("mouseleave", this.handleResume);
      this.addEventListener("focusin", this.handlePause);
      this.addEventListener("focusout", this.handleResume);
      document.addEventListener("visibilitychange", this.syncAutoplay);
      if (typeof IntersectionObserver !== "undefined") {
        this.observer = new IntersectionObserver(
          (entries) => {
            this.inView = Boolean(entries[0]?.isIntersecting);
            this.syncAutoplay();
          },
          { threshold: 0.05 },
        );
        this.observer.observe(this);
      } else {
        this.syncAutoplay();
      }
    }

    this.update(false);
  }

  disconnectedCallback() {
    this.stopAutoplay();
    this.observer?.disconnect();
    this.observer = null;
    this.removeEventListener("click", this.handleClick);
    this.removeEventListener("keydown", this.handleKeyDown);
    this.removeEventListener("mouseenter", this.handlePause);
    this.removeEventListener("mouseleave", this.handleResume);
    this.removeEventListener("focusin", this.handlePause);
    this.removeEventListener("focusout", this.handleResume);
    document.removeEventListener("visibilitychange", this.syncAutoplay);
    const track = this.getTrack();
    track?.removeEventListener("pointerdown", this.handlePointerDown);
    track?.removeEventListener("pointerup", this.handlePointerUp);
  }

  private getTrack(): HTMLElement | null {
    return this.querySelector<HTMLElement>(
      "[data-slider-track], .bcx-slider__track",
    );
  }

  private getDotsWrap(): HTMLElement | null {
    return this.querySelector<HTMLElement>(
      "[data-slider-dots], .bcx-slider__dots",
    );
  }

  private getCounter(): HTMLElement | null {
    return this.querySelector<HTMLElement>(
      "[data-slider-counter], .bcx-slider__counter",
    );
  }

  private buildDots() {
    const dotsWrap = this.getDotsWrap();
    if (!dotsWrap) return;
    dotsWrap.replaceChildren();
    const dotClass =
      this.getAttribute("dot-class") ?? "sc-content-slider-dot bcx-slider__dot";
    for (let i = 0; i <= this.maxIndex; i += 1) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = dotClass;
      dot.setAttribute("data-slider-dot", String(i));
      dot.setAttribute("aria-label", `Slide ${i + 1}`);
      dotsWrap.appendChild(dot);
    }
  }

  go(next: number) {
    if (next < 0) {
      this.index = this.loop ? this.maxIndex : 0;
    } else if (next > this.maxIndex) {
      this.index = this.loop ? 0 : this.maxIndex;
    } else {
      this.index = next;
    }
    this.update(true);
  }

  private update(emit: boolean) {
    const track = this.getTrack();
    if (!track) return;
    const isRtl =
      document.documentElement.dir === "rtl" ||
      getComputedStyle(this).direction === "rtl";
    const pct = (this.index * 100) / this.spv;
    track.style.transform = `translateX(${isRtl ? pct : -pct}%)`;

    const dotsWrap = this.getDotsWrap();
    if (dotsWrap) {
      Array.from(dotsWrap.children).forEach((dot, i) => {
        dot.setAttribute("aria-current", i === this.index ? "true" : "false");
        dot.toggleAttribute("data-active", i === this.index);
      });
    }

    const counter = this.getCounter();
    if (counter) {
      counter.textContent = `${this.index + 1} / ${this.maxIndex + 1}`;
    }

    if (emit) {
      this.dispatchEvent(
        new CustomEvent("slidechange", {
          bubbles: true,
          detail: {
            index: this.index,
            maxIndex: this.maxIndex,
            total: track.children.length,
          },
        }),
      );
    }
  }

  private stopAutoplay() {
    if (this.timer !== null) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  private startAutoplay() {
    if (this.autoplayMs > 0 && this.timer === null) {
      this.timer = setInterval(() => this.go(this.index + 1), this.autoplayMs);
    }
  }

  private syncAutoplay = () => {
    if (!this.paused && this.inView && !document.hidden) {
      this.startAutoplay();
    } else {
      this.stopAutoplay();
    }
  };

  private handlePause = () => {
    this.paused = true;
    this.syncAutoplay();
  };

  private handleResume = () => {
    this.paused = false;
    this.syncAutoplay();
  };

  private handleClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    if (target.closest("[data-slider-prev], [data-bcx-slide-prev]")) {
      this.go(this.index - 1);
      return;
    }
    if (target.closest("[data-slider-next], [data-bcx-slide-next]")) {
      this.go(this.index + 1);
      return;
    }
    const dot = target.closest<HTMLElement>("[data-slider-dot]");
    if (dot) {
      const idx = Number.parseInt(
        dot.getAttribute("data-slider-dot") ?? "",
        10,
      );
      if (Number.isFinite(idx)) {
        this.go(idx);
      }
    }
  };

  private handleKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    const isRtl =
      document.documentElement.dir === "rtl" ||
      getComputedStyle(this).direction === "rtl";
    event.preventDefault();
    this.go(
      this.index +
        (event.key === "ArrowRight" ? (isRtl ? -1 : 1) : isRtl ? 1 : -1),
    );
  };

  private handlePointerDown = (event: PointerEvent) => {
    this.startX = event.clientX;
  };

  private handlePointerUp = (event: PointerEvent) => {
    const dx = event.clientX - this.startX;
    const isRtl =
      document.documentElement.dir === "rtl" ||
      getComputedStyle(this).direction === "rtl";
    if (Math.abs(dx) > 40) {
      this.go(this.index + (dx < 0 !== isRtl ? 1 : -1));
    }
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-content-slider")
) {
  customElements.define("sc-content-slider", ScContentSliderElement);
}

export const contentSliderClasses = {
  root: "flex flex-col gap-3 text-start",
  viewport: "overflow-hidden rounded-[var(--radius-lg)]",
  track: "flex transition-transform duration-300 ease-out",
  controls: "flex items-center justify-between gap-2",
  dots: "flex items-center gap-1.5",
  dot: "size-2 rounded-full bg-muted-foreground/30 transition-colors data-[active]:bg-primary",
} as const;
