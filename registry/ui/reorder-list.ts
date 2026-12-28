/**
 * `<sc-reorder-list>` — Zero-React Light DOM keyboard & button-driven reorderable list.
 * Reorders `[data-reorder-item]` children via `[data-move-up]` / `[data-move-down]` or
 * `Alt+ArrowUp` / `Alt+ArrowDown`, announces changes in `[data-reorder-status]`,
 * and dispatches `reorder`.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScReorderListElement extends BaseHTMLElement {
  connectedCallback() {
    this.syncButtons();
    this.addEventListener("click", this.handleClick);
    this.addEventListener("keydown", this.handleKeyDown);
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.handleClick);
    this.removeEventListener("keydown", this.handleKeyDown);
  }

  private getItems(): HTMLElement[] {
    return Array.from(
      this.querySelectorAll<HTMLElement>("[data-reorder-item]"),
    );
  }

  private syncButtons() {
    const items = this.getItems();
    items.forEach((item, index) => {
      const up = item.querySelector<HTMLButtonElement>("[data-move-up]");
      const down = item.querySelector<HTMLButtonElement>("[data-move-down]");
      if (up) up.disabled = index === 0;
      if (down) down.disabled = index === items.length - 1;
    });
  }

  move(item: HTMLElement, delta: -1 | 1) {
    const items = this.getItems();
    const index = items.indexOf(item);
    const nextIndex = index + delta;
    if (index < 0 || nextIndex < 0 || nextIndex >= items.length) return;

    const parent = item.parentElement;
    if (!parent) return;

    const sibling = items[nextIndex];
    if (delta === -1) {
      parent.insertBefore(item, sibling);
    } else {
      parent.insertBefore(item, sibling.nextSibling);
    }

    this.syncButtons();

    const label = item.getAttribute("data-reorder-label") ?? "Item";
    const status = this.querySelector<HTMLElement>("[data-reorder-status]");
    if (status) {
      status.textContent = `${label} moved to position ${nextIndex + 1} of ${items.length}`;
    }

    this.dispatchEvent(
      new CustomEvent("reorder", {
        bubbles: true,
        detail: {
          order: this.getItems().map(
            (el) => el.getAttribute("data-reorder-item") ?? "",
          ),
        },
      }),
    );
  }

  private handleClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const item = target.closest<HTMLElement>("[data-reorder-item]");
    if (!item) return;

    if (target.closest("[data-move-up]")) {
      this.move(item, -1);
    } else if (target.closest("[data-move-down]")) {
      this.move(item, 1);
    }
  };

  private handleKeyDown = (event: KeyboardEvent) => {
    if (!event.altKey) return;
    const target = event.target;
    if (!(target instanceof Element)) return;
    const item = target.closest<HTMLElement>("[data-reorder-item]");
    if (!item) return;

    if (event.key === "ArrowUp") {
      event.preventDefault();
      this.move(item, -1);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      this.move(item, 1);
    }
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-reorder-list")
) {
  customElements.define("sc-reorder-list", ScReorderListElement);
}

export const reorderListClasses = {
  root: "flex flex-col gap-2 text-start",
  item: "flex items-center justify-between gap-2 rounded-[var(--radius-md)] border border-border bg-card px-3 py-2 text-xs text-card-foreground",
} as const;
