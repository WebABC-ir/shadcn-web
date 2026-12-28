/**
 * `<sc-before-after>` — Zero-React, RTL-aware Light DOM comparison slider.
 * Controls `--sc-position` (0..100%) via pointer drag or keyboard arrows on `[data-handle]`.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScBeforeAfterElement extends BaseHTMLElement {
  private position = 50;
  private dragging = false;

  connectedCallback() {
    const initial = Number(this.getAttribute("value") ?? "50");
    this.position = Number.isFinite(initial) ? this.clamp(initial) : 50;
    this.sync();

    const handle = this.getHandle();
    if (handle) {
      handle.setAttribute("role", "slider");
      handle.setAttribute("aria-valuemin", "0");
      handle.setAttribute("aria-valuemax", "100");
      if (!handle.hasAttribute("tabindex")) {
        handle.setAttribute("tabindex", "0");
      }
      if (!handle.hasAttribute("aria-label")) {
        handle.setAttribute("aria-label", "Comparison position");
      }
      handle.addEventListener("keydown", this.handleKeyDown);
    }

    this.addEventListener("pointerdown", this.handlePointerDown);
    this.addEventListener("pointermove", this.handlePointerMove);
    this.addEventListener("pointerup", this.handlePointerUp);
    this.addEventListener("pointercancel", this.handlePointerUp);
  }

  disconnectedCallback() {
    this.getHandle()?.removeEventListener("keydown", this.handleKeyDown);
    this.removeEventListener("pointerdown", this.handlePointerDown);
    this.removeEventListener("pointermove", this.handlePointerMove);
    this.removeEventListener("pointerup", this.handlePointerUp);
    this.removeEventListener("pointercancel", this.handlePointerUp);
  }

  private getHandle(): HTMLElement | null {
    return this.querySelector<HTMLElement>("[data-handle]");
  }

  private clamp(n: number): number {
    return Math.max(0, Math.min(100, Math.round(n)));
  }

  private isRtl(): boolean {
    return getComputedStyle(this).direction === "rtl";
  }

  private setPosition(next: number) {
    const clamped = this.clamp(next);
    if (clamped === this.position) return;
    this.position = clamped;
    this.sync();
    this.dispatchEvent(
      new CustomEvent("positionchange", {
        bubbles: true,
        detail: { value: this.position },
      }),
    );
  }

  private sync() {
    this.style.setProperty("--sc-position", `${this.position}%`);
    this.setAttribute("value", String(this.position));
    const handle = this.getHandle();
    if (handle) {
      handle.setAttribute("aria-valuenow", String(this.position));
      handle.setAttribute("aria-valuetext", `${this.position}%`);
    }
  }

  private updateFromPointer(clientX: number) {
    const rect = this.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = (clientX - rect.left) / rect.width;
    const pct = this.isRtl() ? (1 - ratio) * 100 : ratio * 100;
    this.setPosition(pct);
  }

  private handlePointerDown = (event: PointerEvent) => {
    this.dragging = true;
    this.setPointerCapture?.(event.pointerId);
    this.updateFromPointer(event.clientX);
  };

  private handlePointerMove = (event: PointerEvent) => {
    if (!this.dragging) return;
    this.updateFromPointer(event.clientX);
  };

  private handlePointerUp = () => {
    this.dragging = false;
  };

  private handleKeyDown = (event: KeyboardEvent) => {
    const step = event.shiftKey ? 10 : 5;
    const dir = this.isRtl() ? -1 : 1;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      this.setPosition(this.position + step * dir);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      this.setPosition(this.position - step * dir);
    } else if (event.key === "Home") {
      event.preventDefault();
      this.setPosition(0);
    } else if (event.key === "End") {
      event.preventDefault();
      this.setPosition(100);
    }
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-before-after")
) {
  customElements.define("sc-before-after", ScBeforeAfterElement);
}

export const beforeAfterClasses = {
  root: "relative block overflow-hidden rounded-[var(--radius-lg)] border border-border select-none touch-none",
  layer: "block w-full",
  handle:
    "absolute inset-y-0 start-[var(--sc-position,50%)] z-10 flex w-0.5 -translate-x-1/2 cursor-ew-resize items-center justify-center bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rtl:translate-x-1/2",
} as const;
