/**
 * `<sc-hotspot>` — Zero-React, zero-Lit Light DOM interactive image hotspots.
 * Toggles `aria-expanded` on `[data-hotspot-pin]` buttons with exclusive open,
 * click-outside dismissal (`[data-hotspot-popover]`), Escape key closing, and
 * `hotspotchange` events.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScHotspotElement extends BaseHTMLElement {
  connectedCallback() {
    document.addEventListener("click", this.handleDocumentClick);
    document.addEventListener("keydown", this.handleKeydown);
  }

  disconnectedCallback() {
    document.removeEventListener("click", this.handleDocumentClick);
    document.removeEventListener("keydown", this.handleKeydown);
  }

  closeAll(except: Element | null = null) {
    this.querySelectorAll<HTMLElement>(
      '[data-hotspot-pin][aria-expanded="true"]',
    ).forEach((pin) => {
      if (pin !== except) {
        pin.setAttribute("aria-expanded", "false");
      }
    });
  }

  private handleDocumentClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const pin = target.closest<HTMLElement>("[data-hotspot-pin]");
    if (pin && this.contains(pin)) {
      const wasOpen = pin.getAttribute("aria-expanded") === "true";
      this.closeAll(pin);
      const nextOpen = !wasOpen;
      pin.setAttribute("aria-expanded", String(nextOpen));
      this.dispatchEvent(
        new CustomEvent("hotspotchange", {
          bubbles: true,
          detail: { pin, open: nextOpen },
        }),
      );
      return;
    }

    if (!target.closest("[data-hotspot-popover]")) {
      this.closeAll(null);
    }
  };

  private handleKeydown = (event: KeyboardEvent) => {
    if (event.key === "Escape") {
      this.closeAll(null);
    }
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-hotspot")
) {
  customElements.define("sc-hotspot", ScHotspotElement);
}

export const hotspotClasses = {
  root: "relative block overflow-hidden rounded-[var(--radius-lg)]",
  pin: "inline-flex size-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground shadow-md transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
  popover:
    "rounded-[var(--radius-md)] border border-border bg-popover p-3 text-start text-sm text-popover-foreground shadow-md",
} as const;
