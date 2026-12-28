/**
 * `<sc-filter-bar>` — Zero-React Light DOM faceted catalog filter bar.
 * Toggles `[data-filter-chip]` buttons (`aria-pressed`), filters `[data-filter-item]`
 * nodes by `data-tags`, updates `[data-filter-count]`, and dispatches `filterchange`.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScFilterBarElement extends BaseHTMLElement {
  private activeTags = new Set<string>();

  connectedCallback() {
    this.sync(false);
    this.addEventListener("click", this.handleClick);
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.handleClick);
  }

  reset() {
    this.activeTags.clear();
    this.sync();
  }

  private sync(emit = true) {
    this.querySelectorAll<HTMLButtonElement>("[data-filter-chip]").forEach(
      (btn) => {
        const tag = btn.getAttribute("data-filter-chip") ?? "";
        const active = this.activeTags.has(tag);
        btn.setAttribute("aria-pressed", String(active));
        btn.toggleAttribute("data-active", active);
      },
    );

    const items = Array.from(
      this.querySelectorAll<HTMLElement>("[data-filter-item]"),
    );
    let visible = 0;

    for (const item of items) {
      const tags = (item.getAttribute("data-tags") ?? "")
        .split(/\s+/)
        .filter(Boolean);
      const matches =
        this.activeTags.size === 0 ||
        Array.from(this.activeTags).every((t) => tags.includes(t));
      item.hidden = !matches;
      if (matches) visible += 1;
    }

    const countEl = this.querySelector<HTMLElement>("[data-filter-count]");
    if (countEl) {
      countEl.textContent = `${visible} of ${items.length} shown`;
    }

    if (emit) {
      this.dispatchEvent(
        new CustomEvent("filterchange", {
          bubbles: true,
          detail: {
            tags: Array.from(this.activeTags),
            visibleCount: visible,
          },
        }),
      );
    }
  }

  private handleClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    if (target.closest("[data-filter-reset]")) {
      this.reset();
      return;
    }

    const chip = target.closest<HTMLButtonElement>("[data-filter-chip]");
    if (!chip) return;
    const tag = chip.getAttribute("data-filter-chip");
    if (!tag) return;

    if (this.activeTags.has(tag)) {
      this.activeTags.delete(tag);
    } else {
      this.activeTags.add(tag);
    }
    this.sync();
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-filter-bar")
) {
  customElements.define("sc-filter-bar", ScFilterBarElement);
}

export const filterBarClasses = {
  root: "flex flex-col gap-3 text-start",
  chips: "flex flex-wrap items-center gap-2",
  chip: "inline-flex h-8 items-center justify-center rounded-full border border-border bg-background px-3 text-xs font-medium text-foreground transition-colors hover:bg-accent data-[active]:border-primary data-[active]:bg-primary data-[active]:text-primary-foreground",
} as const;
