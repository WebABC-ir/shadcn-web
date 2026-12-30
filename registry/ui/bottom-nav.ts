/**
 * `<sc-bottom-nav>` — Zero-React Light DOM mobile bottom navigation dock.
 * Provides safe-area-inset bottom spacing, logical alignment, badge counters,
 * and automatic `aria-current="page"` syncing when clicking tab items.
 */
import { BaseHTMLElement } from "../lib/element";

export class ScBottomNavElement extends BaseHTMLElement {
  connectedCallback() {
    this.classList.add("sc-bottom-nav");
    if (!this.hasAttribute("role")) this.setAttribute("role", "navigation");
    if (!this.hasAttribute("aria-label")) {
      this.setAttribute("aria-label", "Bottom navigation");
    }
    this.addEventListener("click", this.onClick);
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.onClick);
  }

  public setActive(key: string): void {
    this.querySelectorAll<HTMLElement>("[data-nav-key]").forEach((el) => {
      const match = el.getAttribute("data-nav-key") === key;
      if (match) {
        el.setAttribute("aria-current", "page");
        el.setAttribute("data-active", "true");
      } else {
        el.removeAttribute("aria-current");
        el.removeAttribute("data-active");
      }
    });
  }

  private onClick = (event: MouseEvent) => {
    const item = (event.target as HTMLElement | null)?.closest<HTMLElement>(
      "[data-nav-key]",
    );
    if (!item || !this.contains(item)) return;
    const key = item.getAttribute("data-nav-key");
    if (!key) return;
    this.setActive(key);
    this.dispatchEvent(
      new CustomEvent("sc-bottom-nav-select", {
        bubbles: true,
        detail: { key },
      }),
    );
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-bottom-nav")
) {
  customElements.define("sc-bottom-nav", ScBottomNavElement);
}

export const bottomNavPresets = {
  root: "fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t border-border bg-background/95 px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur",
  item: "relative flex min-w-14 flex-col items-center justify-center gap-0.5 rounded-[var(--radius-md)] px-2 py-1 text-[11px] font-medium text-muted-foreground transition-colors hover:text-foreground data-[active=true]:text-foreground",
  badge:
    "absolute top-0.5 end-1.5 inline-flex min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-primary-foreground",
} as const;
