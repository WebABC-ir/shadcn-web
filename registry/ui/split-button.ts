/**
 * `<sc-split-button>` — Zero-React Light DOM primary action + dropdown menu split button.
 * Manages `[data-split-primary]`, `[data-split-toggle]` (`aria-expanded`), `[data-split-menu]`,
 * `[data-split-item]`, Escape/outside-click dismissal, and dispatches `splitaction`.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScSplitButtonElement extends BaseHTMLElement {
  private open = false;

  connectedCallback() {
    this.setOpen(false);
    this.addEventListener("click", this.handleClick);
    this.addEventListener("keydown", this.handleKeyDown);
    document.addEventListener("click", this.handleOutsideClick);
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.handleClick);
    this.removeEventListener("keydown", this.handleKeyDown);
    document.removeEventListener("click", this.handleOutsideClick);
  }

  private getToggle(): HTMLButtonElement | null {
    return this.querySelector<HTMLButtonElement>("[data-split-toggle]");
  }

  private getMenu(): HTMLElement | null {
    return this.querySelector<HTMLElement>("[data-split-menu]");
  }

  setOpen(nextOpen: boolean) {
    this.open = nextOpen;
    this.toggleAttribute("data-open", this.open);
    const toggle = this.getToggle();
    const menu = this.getMenu();
    if (toggle) {
      toggle.setAttribute("aria-haspopup", "menu");
      toggle.setAttribute("aria-expanded", String(this.open));
    }
    if (menu) {
      menu.hidden = !this.open;
    }
  }

  private handleClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    if (target.closest("[data-split-toggle]")) {
      this.setOpen(!this.open);
      return;
    }

    const item = target.closest<HTMLElement>("[data-split-item]");
    if (item) {
      const action =
        item.getAttribute("data-split-item") ?? item.textContent?.trim() ?? "";
      this.setOpen(false);
      this.dispatchEvent(
        new CustomEvent("splitaction", {
          bubbles: true,
          detail: { action },
        }),
      );
      return;
    }

    const primary = target.closest<HTMLElement>("[data-split-primary]");
    if (primary) {
      const action =
        primary.getAttribute("data-split-primary") ??
        primary.textContent?.trim() ??
        "primary";
      this.setOpen(false);
      this.dispatchEvent(
        new CustomEvent("splitaction", {
          bubbles: true,
          detail: { action },
        }),
      );
    }
  };

  private handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape" && this.open) {
      event.preventDefault();
      this.setOpen(false);
      this.getToggle()?.focus();
    }
  };

  private handleOutsideClick = (event: Event) => {
    if (!this.open) return;
    if (event.target instanceof Node && !this.contains(event.target)) {
      this.setOpen(false);
    }
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-split-button")
) {
  customElements.define("sc-split-button", ScSplitButtonElement);
}

export const splitButtonClasses = {
  root: "relative inline-flex items-stretch text-start",
  menu: "absolute end-0 top-full z-30 mt-1 min-w-44 rounded-[var(--radius-md)] border border-border bg-popover p-1 text-popover-foreground shadow-[var(--popover-shadow)]",
  item: "flex w-full items-center rounded-[var(--radius-sm)] px-2.5 py-1.5 text-start text-xs text-foreground hover:bg-accent hover:text-accent-foreground",
} as const;
