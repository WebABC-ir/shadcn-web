/**
 * `<sc-content-toggle>` — Zero-React, zero-Lit Light DOM dual-panel switcher.
 * Toggles `[data-toggle-switch]` (`aria-checked`), updates `data-state="a|b"`,
 * shows/hides `[data-toggle-pane="a|b"]`, and dispatches `togglechange`.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScContentToggleElement extends BaseHTMLElement {
  connectedCallback() {
    this.sync(this.getAttribute("data-state") === "b", false);
    this.addEventListener("click", this.handleClick);
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.handleClick);
  }

  get state(): "a" | "b" {
    return this.getAttribute("data-state") === "b" ? "b" : "a";
  }

  set state(next: "a" | "b") {
    this.sync(next === "b", true);
  }

  private sync(isB: boolean, emit: boolean) {
    const nextState: "a" | "b" = isB ? "b" : "a";
    this.setAttribute("data-state", nextState);

    this.querySelectorAll<HTMLElement>("[data-toggle-switch]").forEach(
      (btn) => {
        btn.setAttribute("aria-checked", isB ? "true" : "false");
      },
    );

    this.querySelectorAll<HTMLElement>("[data-toggle-pane]").forEach((pane) => {
      const paneIsB = pane.getAttribute("data-toggle-pane") === "b";
      pane.hidden = isB ? !paneIsB : paneIsB;
    });

    if (emit) {
      this.dispatchEvent(
        new CustomEvent("togglechange", {
          bubbles: true,
          detail: { state: nextState },
        }),
      );
    }
  }

  private handleClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const btn = target.closest<HTMLElement>("[data-toggle-switch]");
    if (!btn || !this.contains(btn)) return;
    const nextIsB = btn.getAttribute("aria-checked") !== "true";
    this.sync(nextIsB, true);
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-content-toggle")
) {
  customElements.define("sc-content-toggle", ScContentToggleElement);
}

export const contentToggleClasses = {
  root: "flex flex-col gap-4 text-start",
  bar: "inline-flex items-center gap-3",
  pane: "text-start",
} as const;
