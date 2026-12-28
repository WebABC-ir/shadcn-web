/**
 * `<sc-stepper>` — Zero-React Light DOM interactive multi-step wizard.
 * Manages `[data-step-trigger]` buttons (`aria-current="step"`, `data-state`),
 * `[data-step-panel]` visibility, `[data-step-prev]`/`[data-step-next]` navigation,
 * and dispatches `stepchange`.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScStepperElement extends BaseHTMLElement {
  private currentIndex = 0;

  connectedCallback() {
    const initial = Number(this.getAttribute("step") ?? "1") - 1;
    this.goTo(Number.isFinite(initial) ? initial : 0, false);
    this.addEventListener("click", this.handleClick);
    this.addEventListener("keydown", this.handleKeyDown);
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.handleClick);
    this.removeEventListener("keydown", this.handleKeyDown);
  }

  private getTriggers(): HTMLButtonElement[] {
    return Array.from(
      this.querySelectorAll<HTMLButtonElement>("[data-step-trigger]"),
    );
  }

  private getPanels(): HTMLElement[] {
    return Array.from(this.querySelectorAll<HTMLElement>("[data-step-panel]"));
  }

  goTo(index: number, emit = true) {
    const triggers = this.getTriggers();
    const panels = this.getPanels();
    const count = Math.max(triggers.length, panels.length);
    if (count === 0) return;

    this.currentIndex = Math.max(0, Math.min(index, count - 1));
    const stepNumber = this.currentIndex + 1;
    this.setAttribute("step", String(stepNumber));

    triggers.forEach((btn, i) => {
      const state =
        i < this.currentIndex
          ? "complete"
          : i === this.currentIndex
            ? "current"
            : "upcoming";
      btn.setAttribute("data-state", state);
      if (state === "current") {
        btn.setAttribute("aria-current", "step");
      } else {
        btn.removeAttribute("aria-current");
      }
    });

    panels.forEach((panel, i) => {
      panel.hidden = i !== this.currentIndex;
    });

    const prevBtn = this.querySelector<HTMLButtonElement>("[data-step-prev]");
    if (prevBtn) prevBtn.disabled = this.currentIndex <= 0;

    const nextBtn = this.querySelector<HTMLButtonElement>("[data-step-next]");
    if (nextBtn) nextBtn.disabled = this.currentIndex >= count - 1;

    if (emit) {
      this.dispatchEvent(
        new CustomEvent("stepchange", {
          bubbles: true,
          detail: { step: stepNumber, index: this.currentIndex },
        }),
      );
    }
  }

  private handleClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    if (target.closest("[data-step-prev]")) {
      this.goTo(this.currentIndex - 1);
      return;
    }
    if (target.closest("[data-step-next]")) {
      this.goTo(this.currentIndex + 1);
      return;
    }

    const trigger = target.closest<HTMLButtonElement>("[data-step-trigger]");
    if (!trigger) return;
    const idx = this.getTriggers().indexOf(trigger);
    if (idx >= 0) this.goTo(idx);
  };

  private handleKeyDown = (event: KeyboardEvent) => {
    const target = event.target;
    if (
      !(target instanceof Element) ||
      !target.closest("[data-step-trigger]")
    ) {
      return;
    }
    const isRtl = getComputedStyle(this).direction === "rtl";
    if (event.key === "ArrowRight") {
      event.preventDefault();
      this.goTo(this.currentIndex + (isRtl ? -1 : 1));
      this.getTriggers()[this.currentIndex]?.focus();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      this.goTo(this.currentIndex + (isRtl ? 1 : -1));
      this.getTriggers()[this.currentIndex]?.focus();
    }
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-stepper")
) {
  customElements.define("sc-stepper", ScStepperElement);
}

export const stepperClasses = {
  root: "flex flex-col gap-3 text-start",
  list: "flex flex-wrap items-center gap-2",
  trigger:
    "inline-flex items-center gap-1.5 rounded-[var(--radius-control)] border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors data-[state=current]:border-primary data-[state=current]:bg-primary data-[state=current]:text-primary-foreground data-[state=complete]:border-primary data-[state=complete]:text-foreground",
  panel:
    "rounded-[var(--radius-md)] border border-border bg-card p-3 text-xs text-card-foreground",
} as const;
