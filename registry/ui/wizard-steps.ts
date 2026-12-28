/**
 * `<sc-wizard-steps>` — Zero-React Light DOM direction-aware multi-step container.
 * Uses `step` attribute (0-indexed) and animates `[data-wizard-step]` panels forward/backward
 * (RTL-aware, respects `prefers-reduced-motion`).
 */
import { BaseHTMLElement } from "../lib/element";
export class ScWizardStepsElement extends BaseHTMLElement {
  private current = 0;

  static get observedAttributes(): string[] {
    return ["step"];
  }

  connectedCallback() {
    this.current = Math.max(0, Number(this.getAttribute("step")) || 0);
    this.sync(0);
  }

  attributeChangedCallback(
    name: string,
    oldVal: string | null,
    newVal: string | null,
  ) {
    if (name !== "step" || !this.isConnected) return;
    const prev = Number(oldVal ?? this.current) || 0;
    const next = Math.max(0, Number(newVal) || 0);
    this.current = next;
    this.sync(next - prev);
  }

  public goTo(index: number): void {
    const panels = this.getPanels();
    const clamped = Math.max(0, Math.min(panels.length - 1, index));
    this.setAttribute("step", String(clamped));
  }

  public next(): void {
    this.goTo(this.current + 1);
  }

  public prev(): void {
    this.goTo(this.current - 1);
  }

  private getPanels(): HTMLElement[] {
    return Array.from(
      this.querySelectorAll<HTMLElement>(":scope > [data-wizard-step]"),
    );
  }

  private sync(direction: number): void {
    const panels = this.getPanels();
    const reduced =
      typeof window !== "undefined" &&
      !!window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    const isRtl =
      typeof getComputedStyle === "function" &&
      getComputedStyle(this).direction === "rtl";
    const sign = (direction >= 0 ? 1 : -1) * (isRtl ? -1 : 1);

    panels.forEach((panel, idx) => {
      const active = idx === this.current;
      panel.hidden = !active;
      panel.toggleAttribute("data-active", active);
      if (
        active &&
        direction !== 0 &&
        !reduced &&
        typeof panel.animate === "function"
      ) {
        panel.animate(
          [
            { opacity: 0, transform: `translate3d(${sign * 16}px, 0, 0)` },
            { opacity: 1, transform: "translate3d(0, 0, 0)" },
          ],
          { duration: 220, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
        );
      }
    });

    this.dispatchEvent(
      new CustomEvent("stepchange", {
        bubbles: true,
        detail: { step: this.current, total: panels.length },
      }),
    );
  }
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-wizard-steps")
) {
  customElements.define("sc-wizard-steps", ScWizardStepsElement);
}

export const wizardStepsClasses = {
  root: "block w-full overflow-hidden",
  panel: "block w-full",
} as const;
