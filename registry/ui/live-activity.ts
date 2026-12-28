/**
 * `<sc-live-activity>` — Zero-React Light DOM compact floating activity pill
 * for ongoing background jobs (batches, indexing, DB optimization).
 */
import { BaseHTMLElement } from "../lib/element";
export class ScLiveActivityElement extends BaseHTMLElement {
  private labelEl: HTMLSpanElement | null = null;
  private metaEl: HTMLSpanElement | null = null;
  private fillEl: HTMLSpanElement | null = null;

  static get observedAttributes(): string[] {
    return ["label", "meta", "progress", "state"];
  }

  connectedCallback() {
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
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-live-activity")
) {
  customElements.define("sc-live-activity", ScLiveActivityElement);
}

export const liveActivityClasses = {
  root: "inline-flex items-center gap-2.5 rounded-full border bg-card px-3.5 py-1.5 text-xs font-medium shadow-md",
} as const;
