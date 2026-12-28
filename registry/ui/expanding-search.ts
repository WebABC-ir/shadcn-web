/**
 * `<sc-expanding-search>` — Zero-React Light DOM expandable search control.
 * Expands `[data-search-panel]` when `[data-search-toggle]` is clicked, focuses
 * `[data-search-input]`, collapses on Escape, clears via `[data-search-clear]`,
 * and dispatches `searchchange` and `searchsubmit`.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScExpandingSearchElement extends BaseHTMLElement {
  static observedAttributes = ["open"];

  get open(): boolean {
    return this.hasAttribute("open");
  }

  set open(value: boolean) {
    this.toggleAttribute("open", value);
  }

  connectedCallback() {
    this.sync();
    this.addEventListener("click", this.handleClick);
    this.addEventListener("input", this.handleInput);
    this.addEventListener("keydown", this.handleKeyDown);
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.handleClick);
    this.removeEventListener("input", this.handleInput);
    this.removeEventListener("keydown", this.handleKeyDown);
  }

  attributeChangedCallback() {
    this.sync();
  }

  private getToggle(): HTMLButtonElement | null {
    return this.querySelector<HTMLButtonElement>("[data-search-toggle]");
  }

  private getPanel(): HTMLElement | null {
    return this.querySelector<HTMLElement>("[data-search-panel]");
  }

  private getInput(): HTMLInputElement | null {
    return this.querySelector<HTMLInputElement>("[data-search-input]");
  }

  private sync() {
    const isOpen = this.open;
    const toggle = this.getToggle();
    const panel = this.getPanel();

    if (toggle) {
      toggle.setAttribute("aria-expanded", String(isOpen));
    }
    if (panel) {
      panel.hidden = !isOpen;
    }
  }

  private handleClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    if (target.closest("[data-search-toggle]")) {
      this.open = !this.open;
      if (this.open) {
        this.getInput()?.focus();
      }
      return;
    }

    if (target.closest("[data-search-clear]")) {
      const input = this.getInput();
      if (input) {
        input.value = "";
        input.focus();
        this.dispatchEvent(
          new CustomEvent("searchchange", {
            bubbles: true,
            detail: { value: "" },
          }),
        );
      }
    }
  };

  private handleInput = (event: Event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) return;
    if (!target.matches("[data-search-input]")) return;

    this.dispatchEvent(
      new CustomEvent("searchchange", {
        bubbles: true,
        detail: { value: target.value },
      }),
    );
  };

  private handleKeyDown = (event: KeyboardEvent) => {
    if (!this.open) return;
    if (event.key === "Escape") {
      event.preventDefault();
      this.open = false;
      this.getToggle()?.focus();
    } else if (event.key === "Enter") {
      const input = this.getInput();
      if (input && document.activeElement === input) {
        this.dispatchEvent(
          new CustomEvent("searchsubmit", {
            bubbles: true,
            detail: { value: input.value },
          }),
        );
      }
    }
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-expanding-search")
) {
  customElements.define("sc-expanding-search", ScExpandingSearchElement);
}

export const expandingSearchClasses = {
  root: "inline-flex items-center gap-1.5 text-start",
  panel: "inline-flex items-center gap-1.5",
} as const;
