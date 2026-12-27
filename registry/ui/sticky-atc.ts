/**
 * `<sc-sticky-atc>` — Zero-React Light DOM sticky Add-to-Cart bar.
 * Observes a `target` selector (primary Add-to-Cart button) and reveals when it
 * scrolls out of view (unless `always-visible` is set). Dispatches `addtocart`.
 */
export class ScStickyAtcElement extends HTMLElement {
  private observer: IntersectionObserver | null = null;

  connectedCallback() {
    this.addEventListener("click", this.handleClick);
    const selector = this.getAttribute("target");
    if (
      selector &&
      !this.hasAttribute("always-visible") &&
      typeof IntersectionObserver !== "undefined"
    ) {
      const targetEl = document.querySelector(selector);
      if (targetEl) {
        this.observer = new IntersectionObserver(
          (entries) => {
            const visible = entries.some((entry) => entry.isIntersecting);
            this.hidden = visible;
            this.toggleAttribute("data-visible", !visible);
          },
          { threshold: 0 },
        );
        this.observer.observe(targetEl);
        return;
      }
    }
    this.setAttribute("data-visible", "");
  }

  disconnectedCallback() {
    this.observer?.disconnect();
    this.observer = null;
    this.removeEventListener("click", this.handleClick);
  }

  private handleClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element) || !target.closest("[data-atc-action]")) {
      return;
    }
    this.dispatchEvent(
      new CustomEvent("addtocart", {
        bubbles: true,
        detail: { sku: this.getAttribute("sku") ?? "" },
      }),
    );
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-sticky-atc")
) {
  customElements.define("sc-sticky-atc", ScStickyAtcElement);
}

export const stickyAtcClasses = {
  root: "flex items-center justify-between gap-3 rounded-[var(--radius-lg)] border border-border bg-card px-4 py-3 text-start text-card-foreground shadow-[var(--popover-shadow)]",
} as const;
