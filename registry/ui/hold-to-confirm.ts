/**
 * `<sc-hold-to-confirm>` — Zero-React Light DOM press-and-hold destructive confirmation.
 * Tracks pointer or keyboard (`Space`/`Enter`) hold for `duration` ms, updates
 * `--sc-hold-progress` (0..1), cancels safely on release/leave, and dispatches `holdconfirmed`.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScHoldToConfirmElement extends BaseHTMLElement {
  private rafId: number | null = null;
  private startTime = 0;
  private holding = false;

  get duration(): number {
    const parsed = Number(this.getAttribute("duration") ?? "800");
    return Number.isFinite(parsed) && parsed >= 100 ? parsed : 800;
  }

  connectedCallback() {
    this.style.setProperty("--sc-hold-progress", "0");
    this.addEventListener("pointerdown", this.handlePointerDown);
    this.addEventListener("pointerup", this.handleCancel);
    this.addEventListener("pointerleave", this.handleCancel);
    this.addEventListener("pointercancel", this.handleCancel);
    this.addEventListener("keydown", this.handleKeyDown);
    this.addEventListener("keyup", this.handleCancel);
    this.addEventListener("blur", this.handleCancel, true);
  }

  disconnectedCallback() {
    this.stopHold(false);
    this.removeEventListener("pointerdown", this.handlePointerDown);
    this.removeEventListener("pointerup", this.handleCancel);
    this.removeEventListener("pointerleave", this.handleCancel);
    this.removeEventListener("pointercancel", this.handleCancel);
    this.removeEventListener("keydown", this.handleKeyDown);
    this.removeEventListener("keyup", this.handleCancel);
    this.removeEventListener("blur", this.handleCancel, true);
  }

  private getButton(): HTMLButtonElement | null {
    return this.querySelector("button");
  }

  private startHold() {
    const btn = this.getButton();
    if (!btn || btn.disabled || this.holding) return;
    this.holding = true;
    this.startTime = performance.now();
    this.removeAttribute("data-confirmed");
    this.setAttribute("data-holding", "");
    this.tick();
  }

  private tick = () => {
    if (!this.holding) return;
    const elapsed = performance.now() - this.startTime;
    const progress = Math.min(1, elapsed / this.duration);
    this.style.setProperty("--sc-hold-progress", progress.toFixed(3));

    if (progress >= 1) {
      this.stopHold(true);
      return;
    }

    this.rafId = requestAnimationFrame(this.tick);
  };

  private stopHold(confirmed: boolean) {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (!this.holding && !confirmed) return;
    this.holding = false;
    this.removeAttribute("data-holding");

    if (confirmed) {
      this.setAttribute("data-confirmed", "");
      this.style.setProperty("--sc-hold-progress", "1");
      this.dispatchEvent(
        new CustomEvent("holdconfirmed", {
          bubbles: true,
          detail: { duration: this.duration },
        }),
      );
    } else {
      this.style.setProperty("--sc-hold-progress", "0");
    }
  }

  private handlePointerDown = (event: PointerEvent) => {
    if (event.button !== 0) return;
    if (!(event.target instanceof Element) || !event.target.closest("button")) {
      return;
    }
    this.startHold();
  };

  private handleKeyDown = (event: KeyboardEvent) => {
    if (event.repeat) return;
    if (event.key !== " " && event.key !== "Enter") return;
    if (!(event.target instanceof Element) || !event.target.closest("button")) {
      return;
    }
    event.preventDefault();
    this.startHold();
  };

  private handleCancel = () => {
    this.stopHold(false);
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-hold-to-confirm")
) {
  customElements.define("sc-hold-to-confirm", ScHoldToConfirmElement);
}

export const holdToConfirmClasses = {
  root: "inline-flex items-center",
  button:
    "relative inline-flex items-center justify-center overflow-hidden rounded-[var(--radius)] border border-destructive/40 bg-background px-3 py-1.5 text-xs font-medium text-destructive select-none",
} as const;
