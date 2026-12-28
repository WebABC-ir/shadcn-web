/**
 * `<sc-tilt>` — Zero-React, zero-Lit 3D hover tilt surface.
 * Respects `prefers-reduced-motion: reduce` and fine-pointer hover capability
 * (`(hover: hover) and (pointer: fine)`), caching layout geometry on
 * `pointerenter` and throttling transforms via `requestAnimationFrame`.
 *
 * Also auto-enhances any element marked with `[data-sc-tilt]` so block/CMS
 * wrappers can attach tilt behavior without an extra wrapper tag.
 */
import { BaseHTMLElement } from "../lib/element";
function canAnimateTilt(): boolean {
  if (
    typeof window === "undefined" ||
    typeof window.matchMedia !== "function"
  ) {
    return false;
  }
  return (
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches
  );
}

const boundTiltNodes = new WeakMap<HTMLElement, () => void>();

export function bindTilt(
  el: HTMLElement,
  opts: { max?: number; perspective?: number } = {},
): () => void {
  const existing = boundTiltNodes.get(el);
  if (existing) return existing;
  if (!canAnimateTilt()) return () => {};

  const maxAttr = Number(el.getAttribute("max") ?? el.dataset.scTiltMax);
  const perspAttr = Number(
    el.getAttribute("perspective") ?? el.dataset.scTiltPerspective,
  );
  const max =
    Number.isFinite(maxAttr) && maxAttr > 0 ? maxAttr : (opts.max ?? 7);
  const perspective =
    Number.isFinite(perspAttr) && perspAttr > 0
      ? perspAttr
      : (opts.perspective ?? 700);

  let rect: DOMRect | null = null;
  let raf = 0;
  let lastX = 0;
  let lastY = 0;

  if (!el.style.transition) {
    el.style.transition = "transform 0.15s ease";
  }

  const onEnter = () => {
    rect = el.getBoundingClientRect();
  };

  const onMove = (event: PointerEvent) => {
    lastX = event.clientX;
    lastY = event.clientY;
    if (raf) return;
    raf = window.requestAnimationFrame(() => {
      raf = 0;
      const r = rect ?? el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const x = (lastX - r.left) / r.width - 0.5;
      const y = (lastY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(${perspective}px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg)`;
    });
  };

  const onLeave = () => {
    if (raf) {
      window.cancelAnimationFrame(raf);
      raf = 0;
    }
    rect = null;
    el.style.transform = "";
  };

  el.addEventListener("pointerenter", onEnter);
  el.addEventListener("pointermove", onMove);
  el.addEventListener("pointerleave", onLeave);

  const cleanup = () => {
    onLeave();
    el.removeEventListener("pointerenter", onEnter);
    el.removeEventListener("pointermove", onMove);
    el.removeEventListener("pointerleave", onLeave);
    boundTiltNodes.delete(el);
  };

  boundTiltNodes.set(el, cleanup);
  return cleanup;
}

export class ScTiltElement extends BaseHTMLElement {
  private cleanup: (() => void) | null = null;

  connectedCallback() {
    this.cleanup = bindTilt(this);
  }

  disconnectedCallback() {
    this.cleanup?.();
    this.cleanup = null;
  }
}

if (typeof customElements !== "undefined" && !customElements.get("sc-tilt")) {
  customElements.define("sc-tilt", ScTiltElement);
}

function initTiltAttributes() {
  if (typeof document === "undefined" || !canAnimateTilt()) return;
  document
    .querySelectorAll<HTMLElement>("[data-sc-tilt]")
    .forEach((el) => bindTilt(el));
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTiltAttributes, {
      once: true,
    });
  } else {
    initTiltAttributes();
  }
}

export const tiltClasses = {
  root: "block will-change-transform transition-transform duration-150 ease-out motion-reduce:transform-none",
} as const;
