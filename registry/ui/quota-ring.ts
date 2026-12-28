/**
 * `<sc-quota-ring>` — Zero-React Light DOM radial SVG dial with smooth settle & readout.
 * Attributes: `value` (number), `max` (default 100), `size` (default 56), `stroke` (default 5), `label`.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScQuotaRingElement extends BaseHTMLElement {
  static get observedAttributes(): string[] {
    return ["value", "max", "size", "stroke", "label"];
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    if (this.isConnected) this.render();
  }

  private render(): void {
    const max = Math.max(1, Number(this.getAttribute("max")) || 100);
    const value = Math.max(
      0,
      Math.min(max, Number(this.getAttribute("value")) || 0),
    );
    const pct = Math.round((value / max) * 100);
    const size = Math.max(28, Number(this.getAttribute("size")) || 56);
    const stroke = Math.max(2, Number(this.getAttribute("stroke")) || 5);
    const r = (size - stroke) / 2;
    const circ = 2 * Math.PI * r;
    const offset = circ * (1 - value / max);
    const label = this.getAttribute("label") ?? `${pct}%`;

    this.setAttribute("role", "progressbar");
    this.setAttribute("aria-valuemin", "0");
    this.setAttribute("aria-valuemax", String(max));
    this.setAttribute("aria-valuenow", String(value));
    this.style.display = "inline-flex";
    this.style.alignItems = "center";
    this.style.justifyContent = "center";
    this.style.position = "relative";
    this.style.inlineSize = `${size}px`;
    this.style.blockSize = `${size}px`;

    const ns = "http://www.w3.org/2000/svg";
    let svg = this.querySelector<SVGSVGElement>(":scope > svg");
    let fg: SVGCircleElement | null;
    let txt: HTMLSpanElement | null;

    if (!svg) {
      svg = document.createElementNS(ns, "svg");
      svg.setAttribute("viewBox", `0 0 ${size} ${size}`);
      svg.setAttribute("width", String(size));
      svg.setAttribute("height", String(size));
      svg.style.transform = "rotate(-90deg)";

      const bg = document.createElementNS(ns, "circle");
      bg.setAttribute("cx", String(size / 2));
      bg.setAttribute("cy", String(size / 2));
      bg.setAttribute("r", String(r));
      bg.setAttribute("fill", "none");
      bg.setAttribute("stroke", "currentColor");
      bg.setAttribute("stroke-opacity", "0.15");
      bg.setAttribute("stroke-width", String(stroke));

      fg = document.createElementNS(ns, "circle");
      fg.setAttribute("data-ring-fill", "");
      fg.setAttribute("cx", String(size / 2));
      fg.setAttribute("cy", String(size / 2));
      fg.setAttribute("r", String(r));
      fg.setAttribute("fill", "none");
      fg.setAttribute("stroke", "var(--primary, currentColor)");
      fg.setAttribute("stroke-width", String(stroke));
      fg.setAttribute("stroke-linecap", "round");
      fg.style.transition =
        "stroke-dashoffset 320ms cubic-bezier(0.22, 1, 0.36, 1)";

      svg.append(bg, fg);
      txt = document.createElement("span");
      txt.setAttribute("data-ring-label", "");
      txt.style.cssText =
        "position:absolute;font-size:11px;font-weight:600;font-variant-numeric:tabular-nums;";
      this.replaceChildren(svg, txt);
    } else {
      fg = svg.querySelector<SVGCircleElement>("[data-ring-fill]");
      txt = this.querySelector<HTMLSpanElement>("[data-ring-label]");
    }

    if (fg) {
      fg.setAttribute("stroke-dasharray", circ.toFixed(2));
      fg.setAttribute("stroke-dashoffset", offset.toFixed(2));
    }
    if (txt) {
      txt.textContent = label;
    }
  }
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-quota-ring")
) {
  customElements.define("sc-quota-ring", ScQuotaRingElement);
}

export const quotaRingClasses = {
  root: "inline-flex items-center justify-center text-foreground",
} as const;
