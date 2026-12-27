/**
 * `<sc-live-activity>` — Zero-React Light DOM compact live status / background job pill.
 * Toggles `[data-activity-panel]` via `[data-activity-toggle]`, exposes `aria-expanded`,
 * preserves `aria-live="polite"` on `[data-activity-status]`, and dispatches `activitytoggle`.
 */
export class ScLiveActivityElement extends HTMLElement {
  static observedAttributes = ["open", "status"];

  get open(): boolean {
    return this.hasAttribute("open");
  }

  set open(value: boolean) {
    this.toggleAttribute("open", value);
  }

  connectedCallback() {
    const statusEl = this.querySelector<HTMLElement>("[data-activity-status]");
    if (statusEl && !statusEl.hasAttribute("aria-live")) {
      statusEl.setAttribute("aria-live", "polite");
    }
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
    const isOpen = this.open;
    const toggle = this.querySelector<HTMLButtonElement>(
      "[data-activity-toggle]",
    );
    const panel = this.querySelector<HTMLElement>("[data-activity-panel]");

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
    if (!target.closest("[data-activity-toggle]")) return;

    this.open = !this.open;
    this.dispatchEvent(
      new CustomEvent("activitytoggle", {
        bubbles: true,
        detail: { open: this.open },
      }),
    );
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-live-activity")
) {
  customElements.define("sc-live-activity", ScLiveActivityElement);
}

export const liveActivityClasses = {
  root: "inline-flex flex-col gap-2 text-start",
  toggle:
    "inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground shadow-xs",
  panel:
    "rounded-[var(--radius)] border border-border bg-card p-3 text-xs text-muted-foreground shadow-xs",
} as const;
