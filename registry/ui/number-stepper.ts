/**
 * `<sc-number-stepper>` — Zero-React Light DOM numeric stepper with
 * pointer-hold acceleration and tactile min/max wall feedback.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScNumberStepperElement extends BaseHTMLElement {
  private holdTimer = 0;
  private repeatTimer = 0;
  private inputEl: HTMLInputElement | null = null;

  connectedCallback() {
    this.inputEl = this.querySelector<HTMLInputElement>(
      "input[type='number'], input",
    );
    this.addEventListener("pointerdown", this.onPointerDown);
    this.addEventListener("pointerup", this.stopHold);
    this.addEventListener("pointerleave", this.stopHold);
    this.addEventListener("pointercancel", this.stopHold);
  }

  disconnectedCallback() {
    this.stopHold();
    this.removeEventListener("pointerdown", this.onPointerDown);
    this.removeEventListener("pointerup", this.stopHold);
    this.removeEventListener("pointerleave", this.stopHold);
    this.removeEventListener("pointercancel", this.stopHold);
  }

  private stepBy(delta: number) {
    if (!this.inputEl) return;
    const min = this.inputEl.min !== "" ? Number(this.inputEl.min) : -Infinity;
    const max = this.inputEl.max !== "" ? Number(this.inputEl.max) : Infinity;
    const step = Number(this.inputEl.step) || 1;
    const cur = Number(this.inputEl.value) || 0;
    const next = Math.max(min, Math.min(max, cur + delta * step));
    if (next === cur) {
      this.hitWall(delta > 0 ? 1 : -1);
      return;
    }
    this.inputEl.value = String(next);
    this.inputEl.dispatchEvent(new Event("input", { bubbles: true }));
    this.inputEl.dispatchEvent(new Event("change", { bubbles: true }));
  }

  private hitWall(dir: 1 | -1) {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches)
      return;
    this.animate(
      [
        { transform: "translate3d(0,0,0)" },
        { transform: `translate3d(${dir * 3}px,0,0)` },
        { transform: "translate3d(0,0,0)" },
      ],
      { duration: 150, easing: "ease-out" },
    );
  }

  private onPointerDown = (e: PointerEvent) => {
    const btn = (e.target as HTMLElement | null)?.closest<HTMLElement>(
      "[data-step]",
    );
    if (!btn || !this.contains(btn)) return;
    const dir = Number(btn.dataset.step) || 0;
    if (!dir) return;
    e.preventDefault();
    this.stepBy(dir);
    this.holdTimer = window.setTimeout(() => {
      this.repeatTimer = window.setInterval(() => this.stepBy(dir), 85);
    }, 360);
  };

  private stopHold = () => {
    window.clearTimeout(this.holdTimer);
    window.clearInterval(this.repeatTimer);
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-number-stepper")
) {
  customElements.define("sc-number-stepper", ScNumberStepperElement);
}

export const numberStepperClasses = {
  root: "inline-flex items-center rounded-md border border-input bg-background",
} as const;
