/**
 * `<sc-chart>` — Zero-React Light DOM chart container, legend, and accessible
 * hover/focus tooltip coordinator wired to `--chart-1`..`--chart-5` tokens.
 * Annotate SVG/HTML data marks with `data-chart-point`, `data-chart-label`,
 * `data-chart-value`, and optional `data-chart-series`.
 */
import { BaseHTMLElement } from "../lib/element";

export class ScChartElement extends BaseHTMLElement {
  private tooltip: HTMLElement | null = null;

  connectedCallback() {
    if (!this.hasAttribute("role")) this.setAttribute("role", "figure");
    this.tooltip = this.querySelector<HTMLElement>("[data-chart-tooltip]");
    if (this.tooltip) {
      this.tooltip.hidden = true;
      if (!this.tooltip.hasAttribute("role")) {
        this.tooltip.setAttribute("role", "status");
      }
      if (!this.tooltip.hasAttribute("aria-live")) {
        this.tooltip.setAttribute("aria-live", "polite");
      }
    }
    this.addEventListener("pointerover", this.onPointEnter);
    this.addEventListener("pointerleave", this.onPointLeave);
    this.addEventListener("focusin", this.onPointEnter);
    this.addEventListener("focusout", this.onPointLeave);
  }

  disconnectedCallback() {
    this.removeEventListener("pointerover", this.onPointEnter);
    this.removeEventListener("pointerleave", this.onPointLeave);
    this.removeEventListener("focusin", this.onPointEnter);
    this.removeEventListener("focusout", this.onPointLeave);
  }

  private onPointEnter = (event: Event) => {
    const point = (event.target as HTMLElement | null)?.closest<HTMLElement>(
      "[data-chart-point]",
    );
    if (!point || !this.tooltip) return;

    const label = point.getAttribute("data-chart-label") ?? "";
    const value = point.getAttribute("data-chart-value") ?? "";
    const series = point.getAttribute("data-chart-series") ?? "";

    this.tooltip.textContent = [series, label, value]
      .filter(Boolean)
      .join(" · ");
    this.tooltip.hidden = false;

    const hostRect = this.getBoundingClientRect();
    const ptRect = point.getBoundingClientRect();
    const x = ptRect.left - hostRect.left + ptRect.width / 2;
    const y = Math.max(0, ptRect.top - hostRect.top - 8);
    this.tooltip.style.insetInlineStart = `${Math.round(x)}px`;
    this.tooltip.style.insetBlockStart = `${Math.round(y)}px`;
  };

  private onPointLeave = (event: Event) => {
    const related = (event as PointerEvent | FocusEvent)
      .relatedTarget as Node | null;
    if (related && this.contains(related)) {
      const nextPoint = (related as HTMLElement).closest?.(
        "[data-chart-point]",
      );
      if (nextPoint) return;
    }
    if (this.tooltip) this.tooltip.hidden = true;
  };
}

if (typeof customElements !== "undefined" && !customElements.get("sc-chart")) {
  customElements.define("sc-chart", ScChartElement);
}

export const chartPresets = {
  root: "relative flex flex-col gap-3 rounded-[var(--radius-lg)] border border-border bg-card p-4 text-start",
  viewport: "relative w-full overflow-hidden",
  tooltip:
    "pointer-events-none absolute -translate-x-1/2 -translate-y-full rounded-[var(--radius-sm)] border border-border bg-popover px-2.5 py-1 text-xs font-medium text-popover-foreground shadow-md whitespace-nowrap",
  legend: "flex flex-wrap items-center gap-3 text-xs text-muted-foreground",
  legendItem: "inline-flex items-center gap-1.5",
  legendSwatch: "inline-block size-2.5 rounded-xs",
} as const;
