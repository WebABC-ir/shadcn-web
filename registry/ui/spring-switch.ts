/**
 * `<sc-spring-switch>` — Zero-React Light DOM drag/flick & click accessible switch.
 * Supports pointer flick (RTL-aware), click, and Space/Enter keys, syncing an optional hidden `<input>`.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScSpringSwitchElement extends BaseHTMLElement {
  private startX = 0;
  private dragging = false;

  static get observedAttributes(): string[] {
    return ["checked", "disabled"];
  }

  connectedCallback() {
    if (!this.hasAttribute("role")) this.setAttribute("role", "switch");
    if (!this.hasAttribute("tabindex")) this.setAttribute("tabindex", "0");
    this.addEventListener("pointerdown", this.onPointerDown);
    this.addEventListener("pointerup", this.onPointerUp);
    this.addEventListener("keydown", this.onKeyDown);
    this.sync();
  }

  disconnectedCallback() {
    this.removeEventListener("pointerdown", this.onPointerDown);
    this.removeEventListener("pointerup", this.onPointerUp);
    this.removeEventListener("keydown", this.onKeyDown);
  }

  attributeChangedCallback() {
    this.sync();
  }

  public get checked(): boolean {
    return this.hasAttribute("checked");
  }

  public set checked(val: boolean) {
    this.toggleAttribute("checked", val);
  }

  private toggle(next?: boolean): void {
    if (this.hasAttribute("disabled")) return;
    const target = next !== undefined ? next : !this.checked;
    if (target === this.checked) return;
    this.checked = target;
    this.dispatchEvent(
      new CustomEvent("change", { bubbles: true, detail: { checked: target } }),
    );
  }

  private onPointerDown = (e: PointerEvent) => {
    if (e.button !== 0 || this.hasAttribute("disabled")) return;
    this.startX = e.clientX;
    this.dragging = true;
  };

  private onPointerUp = (e: PointerEvent) => {
    if (!this.dragging) return;
    this.dragging = false;
    const dx = e.clientX - this.startX;
    if (Math.abs(dx) >= 10) {
      const isRtl =
        typeof getComputedStyle === "function" &&
        getComputedStyle(this).direction === "rtl";
      const toOn = isRtl ? dx < 0 : dx > 0;
      this.toggle(toOn);
    } else {
      this.toggle();
    }
  };

  private onKeyDown = (e: KeyboardEvent) => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      this.toggle();
    }
  };

  private sync(): void {
    const on = this.checked;
    this.setAttribute("aria-checked", on ? "true" : "false");
    this.setAttribute("data-state", on ? "checked" : "unchecked");
    const input = this.querySelector<HTMLInputElement>(
      "input[type='checkbox']",
    );
    if (input) input.checked = on;
  }
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-spring-switch")
) {
  customElements.define("sc-spring-switch", ScSpringSwitchElement);
}

export const springSwitchClasses = {
  root: "inline-flex h-5 w-9 cursor-pointer items-center rounded-full border-2 border-transparent bg-input transition-colors data-[state=checked]:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
  thumb:
    "pointer-events-none block size-4 rounded-full bg-background shadow-sm transition-transform",
} as const;
