/**
 * `<sc-direction>` — Zero-React Light DOM scoped LTR/RTL direction wrapper.
 * Mirrors shadcn/ui DirectionProvider without React context.
 * Attributes: `dir="ltr|rtl|auto"`, optional `storage-key` for persistence.
 */
import { BaseHTMLElement } from "../lib/element";

export type ScDirectionValue = "ltr" | "rtl" | "auto";

export class ScDirectionElement extends BaseHTMLElement {
  static observedAttributes = ["dir"];

  connectedCallback() {
    const key = this.getAttribute("storage-key");
    if (key && typeof window !== "undefined") {
      try {
        const saved = window.localStorage.getItem(key);
        if (saved === "ltr" || saved === "rtl" || saved === "auto") {
          this.setAttribute("dir", saved);
        }
      } catch {
        // Ignore storage restrictions
      }
    }
    this.syncDirection();
  }

  attributeChangedCallback() {
    this.syncDirection();
  }

  public setDirection(dir: ScDirectionValue): void {
    this.setAttribute("dir", dir);
    const key = this.getAttribute("storage-key");
    if (key && typeof window !== "undefined") {
      try {
        window.localStorage.setItem(key, dir);
      } catch {
        // Ignore storage restrictions
      }
    }
    this.dispatchEvent(
      new CustomEvent("sc:direction-change", {
        bubbles: true,
        detail: { dir },
      }),
    );
  }

  public toggle(): ScDirectionValue {
    const next: ScDirectionValue = this.direction === "rtl" ? "ltr" : "rtl";
    this.setDirection(next);
    return next;
  }

  public get direction(): ScDirectionValue {
    const raw = this.getAttribute("dir");
    if (raw === "rtl" || raw === "ltr" || raw === "auto") return raw;
    if (typeof document !== "undefined") {
      return document.documentElement.dir === "rtl" ? "rtl" : "ltr";
    }
    return "ltr";
  }

  private syncDirection(): void {
    this.setAttribute("data-dir", this.direction);
  }
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-direction")
) {
  customElements.define("sc-direction", ScDirectionElement);
}

export const directionClasses = {
  root: "block text-start",
} as const;
