/**
 * `<sc-swatches>` — Zero-React Light DOM product variant selector (color, size, material).
 * Manages `role="radiogroup"` / `role="radio"`, `aria-checked`, RTL-aware arrow keys,
 * optional `<input>` sync, and dispatches `swatchchange`.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScSwatchesElement extends BaseHTMLElement {
  connectedCallback() {
    if (!this.hasAttribute("role")) {
      this.setAttribute("role", "radiogroup");
    }
    const items = this.getItems();
    const initial =
      this.getAttribute("value") ??
      items[0]?.getAttribute("data-swatch-value") ??
      "";
    if (initial) {
      this.select(initial, false);
    }
    this.addEventListener("click", this.handleClick);
    this.addEventListener("keydown", this.handleKeyDown);
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.handleClick);
    this.removeEventListener("keydown", this.handleKeyDown);
  }

  private getItems(): HTMLButtonElement[] {
    return Array.from(
      this.querySelectorAll<HTMLButtonElement>("[data-swatch-value]"),
    );
  }

  select(value: string, emit = true) {
    const items = this.getItems();
    let matchedLabel = value;

    for (const btn of items) {
      const isSelected = btn.getAttribute("data-swatch-value") === value;
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", String(isSelected));
      btn.tabIndex = isSelected ? 0 : -1;
      btn.toggleAttribute("data-selected", isSelected);
      if (isSelected) {
        matchedLabel =
          btn.getAttribute("data-swatch-label") ??
          btn.getAttribute("aria-label") ??
          btn.textContent?.trim() ??
          value;
      }
    }

    this.setAttribute("value", value);

    const labelEl = this.querySelector<HTMLElement>("[data-swatch-output]");
    if (labelEl) {
      labelEl.textContent = matchedLabel;
    }

    const input = this.querySelector<HTMLInputElement>('input[type="hidden"]');
    if (input) {
      input.value = value;
    }

    if (emit) {
      this.dispatchEvent(
        new CustomEvent("swatchchange", {
          bubbles: true,
          detail: { value, label: matchedLabel },
        }),
      );
    }
  }

  private handleClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const btn = target.closest<HTMLButtonElement>("[data-swatch-value]");
    const val = btn?.getAttribute("data-swatch-value");
    if (val) this.select(val);
  };

  private handleKeyDown = (event: KeyboardEvent) => {
    const items = this.getItems().filter((b) => !b.disabled);
    if (items.length === 0) return;
    const current = items.findIndex(
      (b) => b.getAttribute("aria-checked") === "true",
    );
    const isRtl = getComputedStyle(this).direction === "rtl";

    let delta: number;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      delta = event.key === "ArrowRight" && isRtl ? -1 : 1;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      delta = event.key === "ArrowLeft" && isRtl ? 1 : -1;
    } else {
      return;
    }

    event.preventDefault();
    const nextIdx =
      (Math.max(0, current) + delta + items.length) % items.length;
    const nextBtn = items[nextIdx];
    const nextVal = nextBtn?.getAttribute("data-swatch-value");
    if (nextVal) {
      this.select(nextVal);
      nextBtn.focus();
    }
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-swatches")
) {
  customElements.define("sc-swatches", ScSwatchesElement);
}

export const swatchesClasses = {
  root: "flex flex-col gap-2 text-start",
  list: "flex flex-wrap items-center gap-2",
  swatch:
    "inline-flex min-h-8 min-w-8 items-center justify-center rounded-[var(--radius-control)] border border-border bg-background px-2.5 text-xs font-medium text-foreground transition-colors hover:bg-accent data-[selected]:border-primary data-[selected]:ring-2 data-[selected]:ring-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
} as const;
