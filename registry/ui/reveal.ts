/**
 * `<sc-reveal>` — Zero-React, zero-Lit scroll entrance reveal element.
 * Marks elements revealed (`data-revealed` + `is-inview` class) via a shared
 * `IntersectionObserver`, and immediately reveals everything when
 * `prefers-reduced-motion: reduce` is active or `IntersectionObserver` is
 * unavailable.
 *
 * Also auto-enhances any element marked with `[data-sc-reveal]`, and exports
 * zero-JS CSS utility presets (`nativeRevealClasses`, `nativeSmoothScrollClasses`).
 */
import { BaseHTMLElement } from "../lib/element";
function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

let sharedObserver: IntersectionObserver | null = null;

function markRevealed(el: HTMLElement) {
  el.setAttribute("data-revealed", "");
  el.classList.add("is-inview");
}

function getRevealObserver(): IntersectionObserver | null {
  if (typeof IntersectionObserver === "undefined") return null;
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            markRevealed(entry.target as HTMLElement);
            sharedObserver?.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 },
    );
  }
  return sharedObserver;
}

export function observeReveal(el: HTMLElement) {
  if (el.hasAttribute("data-revealed")) return;
  if (prefersReducedMotion()) {
    markRevealed(el);
    return;
  }
  const obs = getRevealObserver();
  if (!obs) {
    markRevealed(el);
    return;
  }
  obs.observe(el);
}

export class ScRevealElement extends BaseHTMLElement {
  connectedCallback() {
    observeReveal(this);
  }

  disconnectedCallback() {
    sharedObserver?.unobserve(this);
  }
}

if (typeof customElements !== "undefined" && !customElements.get("sc-reveal")) {
  customElements.define("sc-reveal", ScRevealElement);
}

function initRevealAttributes() {
  if (typeof document === "undefined") return;
  document
    .querySelectorAll<HTMLElement>("[data-sc-reveal]")
    .forEach((el) => observeReveal(el));
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initRevealAttributes, {
      once: true,
    });
  } else {
    initRevealAttributes();
  }
}

export const revealClasses = {
  root: "block opacity-0 translate-y-4 transition-[opacity,transform] duration-500 ease-out data-[revealed]:opacity-100 data-[revealed]:translate-y-0 motion-reduce:opacity-100 motion-reduce:translate-y-0 motion-reduce:transition-none",
  fadeDown:
    "block opacity-0 -translate-y-4 transition-[opacity,transform] duration-500 ease-out data-[revealed]:opacity-100 data-[revealed]:translate-y-0 motion-reduce:opacity-100 motion-reduce:translate-y-0",
  zoomIn:
    "block opacity-0 scale-95 transition-[opacity,transform] duration-500 ease-out data-[revealed]:opacity-100 data-[revealed]:scale-100 motion-reduce:opacity-100 motion-reduce:scale-100",
} as const;

/**
 * Zero-JS native CSS utilities:
 * - `nativeRevealClasses`: CSS Scroll-Driven Animations (`animation-timeline: view()`) progressive enhancement.
 * - `nativeSmoothScrollClasses`: Native `scroll-behavior: smooth` + `scroll-margin-top` (0 KB JS).
 */
export const nativeRevealClasses = {
  root: "motion-safe:[animation-timeline:view()] motion-safe:[animation-range:entry_0%_cover_25%]",
} as const;

export const nativeSmoothScrollClasses = {
  root: "scroll-smooth motion-reduce:scroll-auto",
  target: "scroll-mt-20",
} as const;
