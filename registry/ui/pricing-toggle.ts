/**
 * `<sc-pricing-toggle>` — Zero-React Light DOM billing period switcher.
 * Switches `[data-period-trigger="<key>"]` buttons and updates `[data-price-<key>]`
 * text nodes (or `[data-period-panel="<key>"]` visibility).
 */
import { BaseHTMLElement } from "../lib/element";
export class ScPricingToggleElement extends BaseHTMLElement {
  connectedCallback() {
    if (!this.getAttribute("period")) {
      this.setAttribute("period", "monthly");
    }
    this.sync();
    this.addEventListener("click", this.handleClick);
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.handleClick);
  }

  get period(): string {
    return this.getAttribute("period") ?? "monthly";
  }

  set period(value: string) {
    this.setAttribute("period", value);
    this.sync();
  }

  private sync() {
    const active = this.period;
    this.setAttribute("data-period", active);

    this.querySelectorAll<HTMLElement>("[data-period-trigger]").forEach(
      (btn) => {
        const isCurrent = btn.getAttribute("data-period-trigger") === active;
        btn.setAttribute("aria-pressed", String(isCurrent));
        btn.toggleAttribute("data-active", isCurrent);
      },
    );

    this.querySelectorAll<HTMLElement>(`[data-price-${active}]`).forEach(
      (el) => {
        const nextPrice = el.getAttribute(`data-price-${active}`);
        if (nextPrice !== null) {
          el.textContent = nextPrice;
        }
      },
    );

    this.querySelectorAll<HTMLElement>("[data-period-panel]").forEach(
      (panel) => {
        panel.hidden = panel.getAttribute("data-period-panel") !== active;
      },
    );
  }

  private handleClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const trigger = target.closest<HTMLElement>("[data-period-trigger]");
    if (!trigger) return;
    const next = trigger.getAttribute("data-period-trigger");
    if (!next || next === this.period) return;
    this.period = next;
    this.dispatchEvent(
      new CustomEvent("periodchange", {
        bubbles: true,
        detail: { period: next },
      }),
    );
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-pricing-toggle")
) {
  customElements.define("sc-pricing-toggle", ScPricingToggleElement);
}

export const pricingToggleClasses = {
  root: "flex flex-col gap-3 text-start",
  controls:
    "inline-flex items-center gap-1 self-start rounded-[var(--radius-control)] border border-border bg-muted p-1",
  trigger:
    "inline-flex h-8 items-center justify-center rounded-[var(--radius-sm)] px-3 text-xs font-medium text-muted-foreground transition-colors data-[active]:bg-background data-[active]:text-foreground data-[active]:shadow-[var(--surface-shadow)]",
} as const;
