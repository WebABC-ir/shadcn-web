/**
 * `<sc-icon-morph>` — Zero-React Light DOM two-state icon transition toggle.
 * Toggles `pressed` attribute and `aria-pressed` on the inner `<button>`, crossfading
 * `[data-icon-off]` and `[data-icon-on]` with reduced-motion support, and dispatches `morphchange`.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScIconMorphElement extends BaseHTMLElement {
  static observedAttributes = ["pressed"];

  get pressed(): boolean {
    return this.hasAttribute("pressed");
  }

  set pressed(value: boolean) {
    this.toggleAttribute("pressed", value);
  }

  connectedCallback() {
    this.sync();
    this.addEventListener("click", this.handleClick);
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.handleClick);
  }

  attributeChangedCallback() {
    this.sync();
  }

  private sync() {
    const isPressed = this.pressed;
    this.toggleAttribute("data-pressed", isPressed);
    const button = this.querySelector("button");
    if (button) {
      button.setAttribute("aria-pressed", String(isPressed));
    }
  }

  private handleClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element) || !target.closest("button")) return;

    this.pressed = !this.pressed;
    this.dispatchEvent(
      new CustomEvent("morphchange", {
        bubbles: true,
        detail: { pressed: this.pressed },
      }),
    );
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-icon-morph")
) {
  customElements.define("sc-icon-morph", ScIconMorphElement);
}

export const iconMorphClasses = {
  root: "inline-flex items-center",
  button:
    "relative inline-flex size-9 items-center justify-center rounded-[var(--radius)] border border-border bg-background text-foreground hover:bg-accent",
} as const;
