/**
 * `<sc-tooltip-group>` — Zero-React Light DOM shared hover-intent delay coordinator.
 * Delays the first tooltip open (`delay` ms, default 320), then opens sibling triggers
 * instantly within `skip-delay` ms (default 400).
 */
import { BaseHTMLElement } from "../lib/element";
export class ScTooltipGroupElement extends BaseHTMLElement {
  private openTimer: ReturnType<typeof setTimeout> | null = null;
  private warmTimer: ReturnType<typeof setTimeout> | null = null;
  private warm = false;
  private activeTrigger: HTMLElement | null = null;

  connectedCallback() {
    this.addEventListener("pointerenter", this.onEnter, true);
    this.addEventListener("pointerleave", this.onLeave, true);
    this.addEventListener("focusin", this.onEnter, true);
    this.addEventListener("focusout", this.onLeave, true);
  }

  disconnectedCallback() {
    this.clearTimers();
    this.removeEventListener("pointerenter", this.onEnter, true);
    this.removeEventListener("pointerleave", this.onLeave, true);
    this.removeEventListener("focusin", this.onEnter, true);
    this.removeEventListener("focusout", this.onLeave, true);
  }

  private clearTimers(): void {
    if (this.openTimer) clearTimeout(this.openTimer);
    if (this.warmTimer) clearTimeout(this.warmTimer);
    this.openTimer = null;
    this.warmTimer = null;
  }

  private show(trigger: HTMLElement): void {
    if (this.activeTrigger && this.activeTrigger !== trigger) {
      this.activeTrigger.removeAttribute("data-tooltip-open");
    }
    this.activeTrigger = trigger;
    trigger.setAttribute("data-tooltip-open", "");
    this.warm = true;
  }

  private onEnter = (event: Event) => {
    const trigger = (event.target as Element | null)?.closest<HTMLElement>(
      "[data-tooltip]",
    );
    if (!trigger || !this.contains(trigger)) return;
    if (this.warmTimer) clearTimeout(this.warmTimer);
    if (this.openTimer) clearTimeout(this.openTimer);

    const delay = this.warm
      ? 0
      : Math.max(0, Number(this.getAttribute("delay")) || 320);
    if (delay === 0) {
      this.show(trigger);
    } else {
      this.openTimer = setTimeout(() => this.show(trigger), delay);
    }
  };

  private onLeave = (event: Event) => {
    const trigger = (event.target as Element | null)?.closest<HTMLElement>(
      "[data-tooltip]",
    );
    if (!trigger || !this.contains(trigger)) return;
    if (this.openTimer) clearTimeout(this.openTimer);
    trigger.removeAttribute("data-tooltip-open");
    if (this.activeTrigger === trigger) this.activeTrigger = null;

    const skipDelay = Math.max(
      0,
      Number(this.getAttribute("skip-delay")) || 400,
    );
    if (this.warmTimer) clearTimeout(this.warmTimer);
    this.warmTimer = setTimeout(() => {
      this.warm = false;
    }, skipDelay);
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-tooltip-group")
) {
  customElements.define("sc-tooltip-group", ScTooltipGroupElement);
}

export const tooltipGroupClasses = {
  root: "inline-flex items-center gap-1",
} as const;
