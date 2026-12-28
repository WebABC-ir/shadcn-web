/**
 * `<sc-segment-meter>` — Zero-React Light DOM discrete multi-segment meter.
 * Exposes `role="meter"` with ARIA value attributes, renders `segments` discrete
 * cells, and sets `data-tone="default" | "warning" | "danger"` by threshold.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScSegmentMeterElement extends BaseHTMLElement {
  static observedAttributes = [
    "value",
    "max",
    "segments",
    "warn-at",
    "danger-at",
  ];

  get value(): number {
    return Math.max(0, Number(this.getAttribute("value") ?? "0"));
  }

  set value(next: number) {
    this.setAttribute("value", String(Math.max(0, next)));
  }

  get max(): number {
    const parsed = Number(this.getAttribute("max") ?? "100");
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 100;
  }

  get segments(): number {
    const parsed = Number(this.getAttribute("segments") ?? "10");
    return Number.isFinite(parsed) && parsed >= 2 ? Math.floor(parsed) : 10;
  }

  connectedCallback() {
    if (!this.hasAttribute("role")) {
      this.setAttribute("role", "meter");
    }
    this.sync();
  }

  attributeChangedCallback() {
    this.sync();
  }

  private sync() {
    const clamped = Math.min(this.max, this.value);
    const pct = (clamped / this.max) * 100;
    const warnAt = Number(this.getAttribute("warn-at") ?? "70");
    const dangerAt = Number(this.getAttribute("danger-at") ?? "90");

    const tone =
      pct >= dangerAt ? "danger" : pct >= warnAt ? "warning" : "default";
    this.setAttribute("data-tone", tone);
    this.setAttribute("aria-valuemin", "0");
    this.setAttribute("aria-valuemax", String(this.max));
    this.setAttribute("aria-valuenow", String(clamped));

    const total = this.segments;
    const filled = Math.round((clamped / this.max) * total);
    let cells = Array.from(
      this.querySelectorAll<HTMLElement>("[data-segment]"),
    );

    if (cells.length !== total) {
      this.textContent = "";
      cells = [];
      for (let i = 0; i < total; i += 1) {
        const seg = document.createElement("span");
        seg.setAttribute("data-segment", "");
        seg.className = "sc-segment-meter-cell";
        seg.setAttribute("aria-hidden", "true");
        this.appendChild(seg);
        cells.push(seg);
      }
    }

    cells.forEach((cell, idx) => {
      cell.toggleAttribute("data-filled", idx < filled);
    });
  }
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-segment-meter")
) {
  customElements.define("sc-segment-meter", ScSegmentMeterElement);
}

export const segmentMeterClasses = {
  root: "grid w-full grid-flow-col gap-1",
  cell: "h-2 rounded-xs bg-muted transition-colors",
} as const;
