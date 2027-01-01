/**
 * `<sc-spark-bars>` — Zero-React Light DOM inline spark bar chart
 * whose hover/focus readout updates live without layout shift.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScSparkBarsElement extends BaseHTMLElement {
  private readoutEl: HTMLSpanElement | null = null;
  private barsEl: HTMLDivElement | null = null;

  static get observedAttributes(): string[] {
    return ["values", "labels", "unit"];
  }

  connectedCallback() {
    if (!this.hasAttribute("role")) this.setAttribute("role", "group");
    if (!this.barsEl) {
      this.barsEl = document.createElement("div");
      this.barsEl.className = "sc-spark-bars-track";
      this.readoutEl = document.createElement("span");
      this.readoutEl.className = "sc-spark-bars-readout";
      this.replaceChildren(this.barsEl, this.readoutEl);
    }
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  private render() {
    if (!this.barsEl || !this.readoutEl) return;
    const values = (this.getAttribute("values") || "")
      .split(",")
      .map((v) => Number(v.trim()))
      .filter((v) => Number.isFinite(v));
    if (!values.length) return;
    const labels = (this.getAttribute("labels") || "")
      .split(",")
      .map((s) => s.trim());
    const unit = this.getAttribute("unit") || "";
    const max = Math.max(...values, 1);

    const frag = document.createDocumentFragment();
    values.forEach((val, idx) => {
      const bar = document.createElement("button");
      bar.type = "button";
      bar.className = "sc-spark-bar";
      bar.setAttribute("data-spark-bar", "");
      const pct = Math.max(8, Math.round((val / max) * 100));
      bar.style.setProperty("--sc-bar-height", `${pct}%`);
      bar.style.blockSize = `${pct}%`;
      const lbl = labels[idx]
        ? `${labels[idx]}: ${val}${unit}`
        : `${val}${unit}`;
      bar.setAttribute("aria-label", lbl);
      const show = () => {
        if (this.readoutEl) this.readoutEl.textContent = lbl;
      };
      bar.addEventListener("pointerenter", show);
      bar.addEventListener("focus", show);
      frag.appendChild(bar);
    });
    this.barsEl.replaceChildren(frag);
    const last = values[values.length - 1];
    this.readoutEl.textContent = labels[values.length - 1]
      ? `${labels[values.length - 1]}: ${last}${unit}`
      : `${last}${unit}`;
  }
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-spark-bars")
) {
  customElements.define("sc-spark-bars", ScSparkBarsElement);
}

export const sparkBarsClasses = {
  root: "inline-flex items-end gap-2",
} as const;
