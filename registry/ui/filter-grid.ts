/**
 * `<sc-filter-grid>` — Zero-React Light DOM FLIP-animated filterable grid.
 * Rearranges matching `[data-tags]` items smoothly without layout blink.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScFilterGridElement extends BaseHTMLElement {
  private activeFilter = "all";

  connectedCallback() {
    this.addEventListener("click", this.onFilterClick);
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.onFilterClick);
  }

  public filter(tag: string): void {
    this.activeFilter = tag || "all";
    const items = Array.from(
      this.querySelectorAll<HTMLElement>("[data-filter-item]"),
    );
    const reduce = !!window.matchMedia?.("(prefers-reduced-motion: reduce)")
      ?.matches;

    const firstRects = new Map<HTMLElement, DOMRect>();
    if (!reduce) {
      for (const el of items) {
        if (!el.hidden) firstRects.set(el, el.getBoundingClientRect());
      }
    }

    let visibleCount = 0;
    for (const el of items) {
      const tags = (el.dataset.tags || "")
        .split(/[,\s]+/)
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean);
      const match =
        this.activeFilter === "all" ||
        tags.includes(this.activeFilter.toLowerCase());
      el.hidden = !match;
      if (match) visibleCount++;
    }

    if (!reduce) {
      for (const el of items) {
        if (el.hidden) continue;
        const first = firstRects.get(el);
        const last = el.getBoundingClientRect();
        if (first) {
          const dx = first.left - last.left;
          const dy = first.top - last.top;
          if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
            el.animate(
              [
                { transform: `translate3d(${dx}px, ${dy}px, 0)` },
                { transform: "translate3d(0, 0, 0)" },
              ],
              { duration: 240, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
            );
          }
        } else {
          el.animate(
            [
              { opacity: 0, transform: "scale(0.96)" },
              { opacity: 1, transform: "scale(1)" },
            ],
            { duration: 200, easing: "ease-out" },
          );
        }
      }
    }

    for (const btn of this.querySelectorAll<HTMLElement>(
      "[data-filter-trigger]",
    )) {
      const isCurrent =
        (btn.dataset.filterTrigger || "all") === this.activeFilter;
      btn.setAttribute("aria-pressed", isCurrent ? "true" : "false");
      btn.toggleAttribute("data-selected", isCurrent);
    }

    this.dispatchEvent(
      new CustomEvent("sc:filtered", {
        bubbles: true,
        detail: { filter: this.activeFilter, visibleCount },
      }),
    );
  }

  private onFilterClick = (e: MouseEvent) => {
    const trigger = (e.target as HTMLElement | null)?.closest<HTMLElement>(
      "[data-filter-trigger]",
    );
    if (!trigger || !this.contains(trigger)) return;
    this.filter(trigger.dataset.filterTrigger || "all");
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-filter-grid")
) {
  customElements.define("sc-filter-grid", ScFilterGridElement);
}

export const filterGridClasses = {
  root: "flex flex-col gap-4",
  grid: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
} as const;
