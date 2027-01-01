/**
 * `<sc-live-activity>` — Zero-React Light DOM compact floating activity pill
 * for ongoing background jobs (batches, indexing, DB optimization).
 *
 * Supports two Light DOM modes:
 * 1. Slotted disclosure mode: author `[data-activity-toggle]` and `[data-activity-panel]`
 *    (plus optional `[data-activity-status]`) to toggle `open`, `aria-expanded`, and
 *    dispatch `activitytoggle`.
 * 2. Compact progress pill mode: set `label`, `meta`, `progress`, and `state` attributes
 *    (or call `.update(...)`) without slotted toggle/panel children.
 */
import { BaseHTMLElement } from "../lib/element";

export class ScLiveActivityElement extends BaseHTMLElement {
  private labelEl: HTMLSpanElement | null = null;
  private metaEl: HTMLSpanElement | null = null;
  private fillEl: HTMLSpanElement | null = null;
  private slottedMode = false;

  static get observedAttributes(): string[] {
    return ["open", "status", "label", "meta", "progress", "state"];
  }

  get open(): boolean {
    return this.hasAttribute("open");
  }

  set open(value: boolean) {
    this.toggleAttribute("open", value);
  }

  connectedCallback() {
    this.slottedMode = Boolean(
      this.querySelector("[data-activity-toggle], [data-activity-panel]"),
    );

    if (this.slottedMode) {
      const statusEl = this.querySelector<HTMLElement>(
        "[data-activity-status]",
      );
      if (statusEl && !statusEl.hasAttribute("aria-live")) {
        statusEl.setAttribute("aria-live", "polite");
      }
      this.addEventListener("click", this.handleClick);
      this.sync();
      return;
    }

    if (!this.hasAttribute("role")) this.setAttribute("role", "status");
    if (!this.hasAttribute("aria-live"))
      this.setAttribute("aria-live", "polite");
    if (!this.labelEl) {
      const dot = document.createElement("span");
      dot.className = "sc-live-dot";
      dot.setAttribute("aria-hidden", "true");

      this.labelEl = document.createElement("span");
      this.labelEl.className = "sc-live-label";

      this.metaEl = document.createElement("span");
      this.metaEl.className = "sc-live-meta";

      const track = document.createElement("span");
      track.className = "sc-live-track";
      this.fillEl = document.createElement("span");
      this.fillEl.className = "sc-live-fill";
      track.appendChild(this.fillEl);

      this.replaceChildren(dot, this.labelEl, this.metaEl, track);
    }
    this.sync();
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.handleClick);
  }

  attributeChangedCallback() {
    this.sync();
  }

  public update(opts: {
    label?: string;
    meta?: string;
    progress?: number;
    state?: "idle" | "running" | "done" | "error";
  }) {
    if (opts.label !== undefined) this.setAttribute("label", opts.label);
    if (opts.meta !== undefined) this.setAttribute("meta", opts.meta);
    if (opts.progress !== undefined)
      this.setAttribute(
        "progress",
        String(Math.max(0, Math.min(100, opts.progress))),
      );
    if (opts.state !== undefined) this.setAttribute("state", opts.state);
  }

  private sync() {
    if (this.slottedMode) {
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
      return;
    }

    if (!this.labelEl || !this.metaEl || !this.fillEl) return;
    this.labelEl.textContent = this.getAttribute("label") || "";
    this.metaEl.textContent = this.getAttribute("meta") || "";
    const pct = Math.max(
      0,
      Math.min(100, Number(this.getAttribute("progress")) || 0),
    );
    this.fillEl.style.inlineSize = `${pct}%`;
    const state = this.getAttribute("state") || "idle";
    this.dataset.state = state;
    this.hidden = state === "idle";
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
  root: "inline-flex items-center gap-2.5 rounded-full border bg-card px-3.5 py-1.5 text-xs font-medium shadow-md",
  toggle:
    "inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground shadow-xs",
  panel:
    "rounded-[var(--radius)] border border-border bg-card p-3 text-xs text-muted-foreground shadow-xs",
} as const;
