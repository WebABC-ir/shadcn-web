/**
 * `<sc-heat-cells>` — Zero-React Light DOM daily activity heatmap grid.
 * Pass `values="0,2,5,1,..."` (or call `setData([{label, count}])`).
 */
import { BaseHTMLElement } from "../lib/element";
export interface ScHeatCellItem {
  label?: string;
  count: number;
}

export class ScHeatCellsElement extends BaseHTMLElement {
  static get observedAttributes(): string[] {
    return ["values"];
  }

  connectedCallback() {
    this.setAttribute("role", "img");
    this.renderFromAttr();
  }

  attributeChangedCallback() {
    if (this.isConnected) this.renderFromAttr();
  }

  private renderFromAttr(): void {
    const raw = this.getAttribute("values");
    if (!raw) return;
    const items: ScHeatCellItem[] = raw.split(",").map((s, i) => ({
      label: `Day ${i + 1}`,
      count: Math.max(0, Number(s.trim()) || 0),
    }));
    this.setData(items);
  }

  public setData(items: ScHeatCellItem[]): void {
    const max = Math.max(1, ...items.map((x) => x.count));
    this.style.display = "grid";
    this.style.gridTemplateColumns = `repeat(${Math.min(items.length || 1, Number(this.getAttribute("cols")) || 14)}, minmax(0, 1fr))`;
    this.style.gap = "3px";

    const frag = document.createDocumentFragment();
    for (const item of items) {
      const level =
        item.count <= 0 ? 0 : Math.min(4, Math.ceil((item.count / max) * 4));
      const cell = document.createElement("span");
      cell.className = "sc-heat-cell";
      cell.dataset.level = String(level);
      cell.title = `${item.label ?? ""}: ${item.count}`;
      const alpha = [0.08, 0.25, 0.48, 0.72, 1][level];
      cell.style.cssText = `display:block;aspect-ratio:1/1;border-radius:3px;background:color-mix(in oklab, var(--primary, #2d59c3) ${Math.round(alpha * 100)}%, transparent);`;
      frag.appendChild(cell);
    }
    this.replaceChildren(frag);
  }
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-heat-cells")
) {
  customElements.define("sc-heat-cells", ScHeatCellsElement);
}

export const heatCellsClasses = {
  root: "grid gap-1",
} as const;
