/**
 * `<sc-show-more>` — Zero-React Light DOM expandable clamp container.
 * Toggles `data-expanded` when `[data-toggle]` is clicked and syncs `aria-expanded`.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScShowMoreElement extends BaseHTMLElement {
  connectedCallback() {
    this.sync();
    this.addEventListener("click", this.handleClick);
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.handleClick);
  }

  get expanded(): boolean {
    return this.hasAttribute("expanded");
  }

  set expanded(value: boolean) {
    this.toggleAttribute("expanded", value);
    this.sync();
  }

  private sync() {
    const isExpanded = this.expanded;
    this.toggleAttribute("data-expanded", isExpanded);
    const toggle = this.querySelector<HTMLButtonElement>("[data-toggle]");
    if (toggle) {
      toggle.setAttribute("aria-expanded", String(isExpanded));
      const moreLabel = toggle.getAttribute("data-more-label") ?? "Show more";
      const lessLabel = toggle.getAttribute("data-less-label") ?? "Show less";
      toggle.textContent = isExpanded ? lessLabel : moreLabel;
    }
  }

  private handleClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element) || !target.closest("[data-toggle]")) {
      return;
    }
    this.expanded = !this.expanded;
    this.dispatchEvent(
      new CustomEvent("expandedchange", {
        bubbles: true,
        detail: { expanded: this.expanded },
      }),
    );
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-show-more")
) {
  customElements.define("sc-show-more", ScShowMoreElement);
}

export const showMoreClasses = {
  root: "flex flex-col gap-2 text-start",
  content: "relative overflow-hidden text-sm text-muted-foreground",
  toggle:
    "self-start text-xs font-medium text-foreground underline underline-offset-4 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-[var(--radius-sm)]",
} as const;
