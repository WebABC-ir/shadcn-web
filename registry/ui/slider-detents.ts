/**
 * `<sc-slider-detents>` — Zero-React Light DOM range slider with magnetic discrete detents.
 * Snaps to configured `stops` (comma-separated numbers), syncs clickable `[data-detent-stop]` ticks,
 * updates `[data-detent-output]`, and emits `detentchange`.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScSliderDetentsElement extends BaseHTMLElement {
  static observedAttributes = ["value", "stops"];

  connectedCallback() {
    this.addEventListener("input", this.handleInput);
    this.addEventListener("change", this.handleChange);
    this.addEventListener("click", this.handleClick);
    this.sync(this.readValue(), false);
  }

  disconnectedCallback() {
    this.removeEventListener("input", this.handleInput);
    this.removeEventListener("change", this.handleChange);
    this.removeEventListener("click", this.handleClick);
  }

  attributeChangedCallback() {
    if (this.isConnected) {
      this.sync(this.readValue(), false);
    }
  }

  get stops(): number[] {
    const raw = this.getAttribute("stops") ?? "0,25,50,75,100";
    const parsed = raw
      .split(",")
      .map((item) => Number(item.trim()))
      .filter((num) => Number.isFinite(num))
      .sort((a, b) => a - b);
    return parsed.length > 0 ? parsed : [0, 50, 100];
  }

  get input(): HTMLInputElement | null {
    return this.querySelector<HTMLInputElement>("[data-detent-input]");
  }

  get value(): number {
    return this.readValue();
  }

  set value(next: number) {
    const snapped = this.nearestStop(next);
    this.setAttribute("value", String(snapped));
    this.sync(snapped, true);
  }

  private readValue(): number {
    const input = this.input;
    const raw =
      this.getAttribute("value") ?? input?.value ?? String(this.stops[0] ?? 0);
    const parsed = Number(raw);
    return Number.isFinite(parsed) ? parsed : (this.stops[0] ?? 0);
  }

  private nearestStop(target: number): number {
    const stops = this.stops;
    let best = stops[0] ?? 0;
    let bestDist = Math.abs(target - best);
    for (const stop of stops) {
      const dist = Math.abs(target - stop);
      if (dist < bestDist) {
        best = stop;
        bestDist = dist;
      }
    }
    return best;
  }

  private sync(val: number, emit: boolean) {
    const stops = this.stops;
    const min = stops[0] ?? 0;
    const max = stops[stops.length - 1] ?? 100;
    const snapped = this.nearestStop(val);

    const input = this.input;
    if (input) {
      input.min = String(min);
      input.max = String(max);
      input.value = String(snapped);
    }

    const suffix = this.getAttribute("suffix") ?? "";
    const output = this.querySelector<HTMLElement>("[data-detent-output]");
    if (output) {
      output.textContent = `${snapped}${suffix}`;
    }

    const stopBtns =
      this.querySelectorAll<HTMLButtonElement>("[data-detent-stop]");
    stopBtns.forEach((btn) => {
      const stopVal = Number(btn.getAttribute("data-detent-stop"));
      if (stopVal === snapped) {
        btn.setAttribute("data-active", "");
        btn.setAttribute("aria-pressed", "true");
      } else {
        btn.removeAttribute("data-active");
        btn.setAttribute("aria-pressed", "false");
      }
    });

    if (emit) {
      this.dispatchEvent(
        new CustomEvent("detentchange", {
          bubbles: true,
          detail: { value: snapped },
        }),
      );
    }
  }

  private handleInput = (event: Event) => {
    const target = event.target as HTMLInputElement | null;
    if (!target?.matches("[data-detent-input]")) return;
    const snapped = this.nearestStop(Number(target.value));
    this.setAttribute("value", String(snapped));
    this.sync(snapped, true);
  };

  private handleChange = (event: Event) => {
    const target = event.target as HTMLInputElement | null;
    if (!target?.matches("[data-detent-input]")) return;
    const snapped = this.nearestStop(Number(target.value));
    this.setAttribute("value", String(snapped));
    this.sync(snapped, true);
  };

  private handleClick = (event: Event) => {
    const btn = (
      event.target as HTMLElement | null
    )?.closest<HTMLButtonElement>("[data-detent-stop]");
    if (!btn) return;
    const stopVal = Number(btn.getAttribute("data-detent-stop"));
    if (Number.isFinite(stopVal)) {
      this.value = stopVal;
    }
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-slider-detents")
) {
  customElements.define("sc-slider-detents", ScSliderDetentsElement);
}

export const sliderDetentsClasses = {
  root: "flex flex-col gap-2.5 text-start",
  stops: "flex items-center justify-between gap-1",
} as const;
