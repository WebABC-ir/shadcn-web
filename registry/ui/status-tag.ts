/**
 * `<sc-status-tag>` — Zero-React Light DOM width-locked in-place status morph pill.
 * Updates `state` (`idle|running|done|error`) and `label` without layout shift.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScStatusTagElement extends BaseHTMLElement {
  static get observedAttributes(): string[] {
    return ["state", "label"];
  }

  connectedCallback() {
    if (!this.hasAttribute("role")) this.setAttribute("role", "status");
    if (!this.hasAttribute("aria-live"))
      this.setAttribute("aria-live", "polite");
    this.classList.add("ui-status-tag");
    this.sync();
  }

  attributeChangedCallback() {
    this.sync();
  }

  public setStatus(
    state: "idle" | "running" | "done" | "error",
    label: string,
  ): void {
    const rect = this.getBoundingClientRect();
    if (rect.width > 0) {
      this.style.minInlineSize = `${Math.ceil(rect.width)}px`;
    }
    this.setAttribute("state", state);
    this.setAttribute("label", label);
  }

  private sync(): void {
    const state = this.getAttribute("state") ?? "idle";
    const label = this.getAttribute("label") ?? this.textContent?.trim() ?? "";
    this.setAttribute("data-state", state);
    if (label) {
      this.textContent = label;
    }
  }
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-status-tag")
) {
  customElements.define("sc-status-tag", ScStatusTagElement);
}

export const statusTagClasses = {
  root: "ui-status-tag inline-flex items-center justify-center gap-1.5 rounded-full border border-border px-2.5 py-0.5 text-xs font-medium",
} as const;
