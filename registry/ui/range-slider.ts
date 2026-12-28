/**
 * `<sc-range-slider>` — Zero-React, zero-Lit native `<input type="range">`
 * single or dual-thumb range slider with formatted `<output>`, CSS progress
 * variables (`--sc-rs-start`/`--sc-rs-end` + `--bcx-rs-start`/`--bcx-rs-end`),
 * `rangechange` events, and optional URL query-param filter application.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScRangeSliderElement extends BaseHTMLElement {
  private minInput: HTMLInputElement | null = null;
  private maxInput: HTMLInputElement | null = null;
  private outputEl: HTMLElement | null = null;
  private applyBtn: HTMLElement | null = null;

  connectedCallback() {
    this.minInput =
      this.querySelector<HTMLInputElement>("[data-range-min]") ??
      this.querySelector<HTMLInputElement>('input[type="range"]');
    this.maxInput = this.querySelector<HTMLInputElement>("[data-range-max]");
    this.outputEl =
      this.querySelector<HTMLElement>("[data-range-output]") ??
      this.querySelector<HTMLElement>("output");
    this.applyBtn = this.querySelector<HTMLElement>("[data-range-apply]");

    if (!this.minInput) return;

    this.minInput.addEventListener("input", this.onMinInput);
    this.maxInput?.addEventListener("input", this.onMaxInput);
    this.applyBtn?.addEventListener("click", this.onApply);
    this.sync("min", false);
  }

  disconnectedCallback() {
    this.minInput?.removeEventListener("input", this.onMinInput);
    this.maxInput?.removeEventListener("input", this.onMaxInput);
    this.applyBtn?.removeEventListener("click", this.onApply);
  }

  private get mode(): "single" | "range" {
    return this.getAttribute("mode") === "range" && this.maxInput
      ? "range"
      : "single";
  }

  private getNum(attr: string, fallback: number): number {
    const val = Number(this.getAttribute(attr));
    return Number.isFinite(val) ? val : fallback;
  }

  private formatValue(n: number): string {
    const prefix = this.getAttribute("prefix") ?? "";
    const suffix = this.getAttribute("suffix") ?? "";
    const num = Number.isInteger(n) ? String(n) : String(Number(n.toFixed(2)));
    return `${prefix}${num}${suffix}`;
  }

  private sync(active: "min" | "max", emit: boolean) {
    if (!this.minInput) return;
    const min = this.getNum("min", 0);
    const max = this.getNum("max", 100);
    const step = Math.max(0.01, this.getNum("step", 1));

    let v1 = Number(this.minInput.value);
    let v2 = this.maxInput ? Number(this.maxInput.value) : max;

    if (this.mode === "range" && this.maxInput && v1 > v2 - step) {
      if (active === "min") {
        v1 = Math.max(min, v2 - step);
        this.minInput.value = String(v1);
      } else {
        v2 = Math.min(max, v1 + step);
        this.maxInput.value = String(v2);
      }
    }

    const span = Math.max(0.0001, max - min);
    const startPct = this.mode === "range" ? ((v1 - min) / span) * 100 : 0;
    const endPct =
      this.mode === "range"
        ? ((v2 - min) / span) * 100
        : ((v1 - min) / span) * 100;

    const startStr = `${startPct.toFixed(2)}%`;
    const endStr = `${endPct.toFixed(2)}%`;
    this.style.setProperty("--sc-rs-start", startStr);
    this.style.setProperty("--sc-rs-end", endStr);
    this.style.setProperty("--bcx-rs-start", startStr);
    this.style.setProperty("--bcx-rs-end", endStr);

    if (this.outputEl) {
      this.outputEl.textContent =
        this.mode === "range"
          ? `${this.formatValue(v1)} – ${this.formatValue(v2)}`
          : this.formatValue(v1);
    }

    if (emit) {
      const detail =
        this.mode === "range" ? { min: v1, max: v2 } : { value: v1 };
      this.dispatchEvent(
        new CustomEvent("rangechange", { bubbles: true, detail }),
      );
      this.dispatchEvent(
        new CustomEvent("shadcn:slider-change", { bubbles: true, detail }),
      );
    }
  }

  private onMinInput = () => {
    this.sync("min", true);
  };

  private onMaxInput = () => {
    this.sync("max", true);
  };

  private onApply = () => {
    if (!this.minInput) return;
    const minParam = this.getAttribute("min-param") ?? "min_price";
    const maxParam = this.getAttribute("max-param") ?? "max_price";
    const url = new URL(window.location.href);
    url.searchParams.set(minParam, this.minInput.value);
    if (this.maxInput) {
      url.searchParams.set(maxParam, this.maxInput.value);
    }
    url.searchParams.delete("paged");
    window.location.assign(url.toString());
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-range-slider")
) {
  customElements.define("sc-range-slider", ScRangeSliderElement);
}

export const rangeSliderClasses = {
  root: "flex w-full flex-col gap-2 text-start",
  header: "flex items-center justify-between gap-2 text-sm",
  output: "font-medium tabular-nums text-muted-foreground",
} as const;
