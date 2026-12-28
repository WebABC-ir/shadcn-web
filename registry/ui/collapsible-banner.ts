/**
 * `<sc-collapsible-banner>` — Zero-React Light DOM banner that folds to its title
 * or dismisses cleanly, with optional `storage-key` persistence.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScCollapsibleBannerElement extends BaseHTMLElement {
  connectedCallback() {
    const key = this.getAttribute("storage-key");
    if (key) {
      try {
        const saved = localStorage.getItem(key);
        if (saved === "dismissed") {
          this.hidden = true;
          return;
        }
        if (saved === "collapsed") {
          this.setAttribute("collapsed", "");
        }
      } catch {
        // Storage unavailable.
      }
    }
    this.addEventListener("click", this.onClick);
    this.sync();
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.onClick);
  }

  private onClick = (event: Event) => {
    const el = event.target as Element | null;
    if (el?.closest("[data-banner-dismiss]")) {
      this.hidden = true;
      this.persist("dismissed");
      this.dispatchEvent(new CustomEvent("bannerdismiss", { bubbles: true }));
      return;
    }
    if (el?.closest("[data-banner-toggle]")) {
      const next = !this.hasAttribute("collapsed");
      this.toggleAttribute("collapsed", next);
      this.persist(next ? "collapsed" : "open");
      this.sync();
    }
  };

  private persist(state: string): void {
    const key = this.getAttribute("storage-key");
    if (!key) return;
    try {
      localStorage.setItem(key, state);
    } catch {
      // Storage unavailable.
    }
  }

  private sync(): void {
    const collapsed = this.hasAttribute("collapsed");
    const body = this.querySelector<HTMLElement>("[data-banner-body]");
    if (body) body.hidden = collapsed;
    const btn = this.querySelector<HTMLElement>("[data-banner-toggle]");
    if (btn) btn.setAttribute("aria-expanded", collapsed ? "false" : "true");
  }
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-collapsible-banner")
) {
  customElements.define("sc-collapsible-banner", ScCollapsibleBannerElement);
}

export const collapsibleBannerClasses = {
  root: "block rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm",
} as const;
