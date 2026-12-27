/**
 * `<sc-spark-bars>` — Zero-React Light DOM CSS micro bar-chart for KPI cards.
 * Parses comma-separated numbers from `values`, renders normalized bars using
 * `--sc-bar-height`, and maintains an accessible `role="img"` summary.
 */
export class ScSparkBarsElement extends HTMLElement {
  static observedAttributes = ["values", "max"];

  connectedCallback() {
    if (!this.hasAttribute("role")) {
      this.setAttribute("role", "img");
    }
    this.renderBars();
  }

  attributeChangedCallback() {
    this.renderBars();
  }

  private parseValues(): number[] {
    const raw = this.getAttribute("values") ?? "";
    return raw
      .split(",")
      .map((part) => Number(part.trim()))
      .filter((num) => Number.isFinite(num) && num >= 0);
  }

  private renderBars() {
    const values = this.parseValues();
    if (values.length === 0) return;

    const maxAttr = Number(this.getAttribute("max"));
    const maxVal =
      Number.isFinite(maxAttr) && maxAttr > 0
        ? maxAttr
        : Math.max(...values, 1);

    if (!this.hasAttribute("aria-label")) {
      const latest = values[values.length - 1];
      this.setAttribute(
        "aria-label",
        `Trend across ${values.length} points, latest ${latest}`,
      );
    }

    const existing = Array.from(
      this.querySelectorAll<HTMLElement>("[data-spark-bar]"),
    );

    if (existing.length !== values.length) {
      this.textContent = "";
      for (const val of values) {
        const bar = document.createElement("span");
        bar.setAttribute("data-spark-bar", "");
        bar.className = "sc-spark-bar";
        bar.setAttribute("aria-hidden", "true");
        bar.style.setProperty(
          "--sc-bar-height",
          `${Math.max(8, Math.round((val / maxVal) * 100))}%`,
        );
        this.appendChild(bar);
      }
      return;
    }

    existing.forEach((bar, index) => {
      const val = values[index] ?? 0;
      bar.style.setProperty(
        "--sc-bar-height",
        `${Math.max(8, Math.round((val / maxVal) * 100))}%`,
      );
    });
  }
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-spark-bars")
) {
  customElements.define("sc-spark-bars", ScSparkBarsElement);
}

export const sparkBarsClasses = {
  root: "inline-flex h-10 items-end gap-1",
  bar: "w-2 rounded-xs bg-primary/80 transition-[height] duration-200",
} as const;
