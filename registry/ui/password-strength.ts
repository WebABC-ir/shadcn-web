/**
 * `<sc-password-strength>` — Zero-React Light DOM live password strength meter.
 * Evaluates a target `<input>` (`target="#selector"` or nested input), updates
 * `role="meter"` (`aria-valuenow` 0..4), `[data-strength-label]`, `data-level`,
 * and dispatches `strengthchange`.
 */
import { BaseHTMLElement } from "../lib/element";
const LABELS = ["Empty", "Weak", "Fair", "Good", "Strong"] as const;

export function scorePassword(value: string): number {
  if (!value) return 0;
  let score = 0;
  if (value.length >= 8) score += 1;
  if (value.length >= 12) score += 1;
  if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score += 1;
  if (/\d/.test(value) && /[^A-Za-z0-9]/.test(value)) score += 1;
  return Math.max(1, Math.min(4, score));
}

export class ScPasswordStrengthElement extends BaseHTMLElement {
  private inputEl: HTMLInputElement | null = null;

  connectedCallback() {
    const selector = this.getAttribute("target");
    this.inputEl = selector
      ? document.querySelector<HTMLInputElement>(selector)
      : this.querySelector<HTMLInputElement>("input");

    this.inputEl?.addEventListener("input", this.handleInput);
    this.evaluate(false);
  }

  disconnectedCallback() {
    this.inputEl?.removeEventListener("input", this.handleInput);
    this.inputEl = null;
  }

  private evaluate(emit = true) {
    const value = this.inputEl?.value ?? "";
    const level = scorePassword(value);
    const label = LABELS[level] ?? "Empty";

    this.setAttribute("data-level", String(level));
    const meter = this.querySelector<HTMLElement>('[role="meter"]');
    if (meter) {
      meter.setAttribute("aria-valuemin", "0");
      meter.setAttribute("aria-valuemax", "4");
      meter.setAttribute("aria-valuenow", String(level));
      meter.setAttribute("aria-valuetext", label);
    }

    const labelEl = this.querySelector<HTMLElement>("[data-strength-label]");
    if (labelEl) {
      labelEl.textContent = label;
    }

    this.querySelectorAll<HTMLElement>("[data-strength-bar]").forEach(
      (bar, idx) => {
        bar.toggleAttribute("data-active", idx < level);
      },
    );

    if (emit) {
      this.dispatchEvent(
        new CustomEvent("strengthchange", {
          bubbles: true,
          detail: { level, label },
        }),
      );
    }
  }

  private handleInput = () => {
    this.evaluate(true);
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-password-strength")
) {
  customElements.define("sc-password-strength", ScPasswordStrengthElement);
}

export const passwordStrengthClasses = {
  root: "flex flex-col gap-2 text-start",
  bars: "grid grid-cols-4 gap-1.5",
  bar: "h-1.5 rounded-full bg-muted transition-colors data-[active]:bg-primary",
} as const;
