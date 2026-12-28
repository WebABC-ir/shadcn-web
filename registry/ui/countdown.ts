/**
 * `<sc-countdown>` — Zero-React Light DOM countdown timer.
 * Accepts `target` (ISO timestamp) or `seconds` (relative duration) and updates
 * `[data-days]`, `[data-hours]`, `[data-minutes]`, and `[data-seconds]` slots.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScCountdownElement extends BaseHTMLElement {
  private timer: ReturnType<typeof setInterval> | null = null;
  private endTime = 0;

  connectedCallback() {
    const targetAttr = this.getAttribute("target");
    const secondsAttr = this.getAttribute("seconds");
    if (targetAttr) {
      const parsed = Date.parse(targetAttr);
      this.endTime = Number.isFinite(parsed) ? parsed : Date.now();
    } else {
      const secs = Number(secondsAttr ?? "3600");
      this.endTime = Date.now() + (Number.isFinite(secs) ? secs : 3600) * 1000;
    }

    this.tick();
    this.timer = setInterval(() => this.tick(), 1000);
  }

  disconnectedCallback() {
    if (this.timer !== null) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  private pad(n: number): string {
    return String(Math.max(0, Math.floor(n))).padStart(2, "0");
  }

  private tick() {
    const remainingMs = Math.max(0, this.endTime - Date.now());
    const totalSeconds = Math.floor(remainingMs / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const daysEl = this.querySelector<HTMLElement>("[data-days]");
    const hoursEl = this.querySelector<HTMLElement>("[data-hours]");
    const minutesEl = this.querySelector<HTMLElement>("[data-minutes]");
    const secondsEl = this.querySelector<HTMLElement>("[data-seconds]");

    if (daysEl) daysEl.textContent = this.pad(days);
    if (hoursEl) hoursEl.textContent = this.pad(hours);
    if (minutesEl) minutesEl.textContent = this.pad(minutes);
    if (secondsEl) secondsEl.textContent = this.pad(seconds);

    if (remainingMs <= 0 && this.timer !== null) {
      clearInterval(this.timer);
      this.timer = null;
      this.setAttribute("data-complete", "");
      this.dispatchEvent(new CustomEvent("complete", { bubbles: true }));
    }
  }
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-countdown")
) {
  customElements.define("sc-countdown", ScCountdownElement);
}

export const countdownClasses = {
  root: "inline-flex items-center gap-2 font-mono tabular-nums text-start",
  unit: "flex flex-col items-center rounded-[var(--radius-md)] border border-border bg-card px-2.5 py-1.5",
  value: "text-base font-semibold leading-none text-foreground",
  label: "mt-1 text-[0.6875rem] text-muted-foreground",
} as const;
