/**
 * `<sc-sticky-atc>` — Zero-React Light DOM sticky Add-to-Cart bar.
 * Observes a `target` selector (e.g. `form.cart` or primary Add-to-Cart button)
 * and reveals when scrolled out of view (or scrolled past when `mode="scrolled-past"`).
 * Syncs `data-visible`, `is-visible` class, `aria-hidden`, and `inert`.
 * When `[data-atc-action]` is clicked, dispatches `addtocart` and—if `auto-submit`
 * is set—clicks the target form's submit button or scrolls to it for variation selection.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScStickyAtcElement extends BaseHTMLElement {
  private observer: IntersectionObserver | null = null;
  private scrollTicking = false;
  private boundScroll = false;

  connectedCallback() {
    this.addEventListener("click", this.handleClick);
    const selector = this.getAttribute("target");
    const alwaysVisible = this.hasAttribute("always-visible");
    const scrolledPastMode = this.getAttribute("mode") === "scrolled-past";

    if (alwaysVisible) {
      this.setVisible(true);
      return;
    }

    const targetEl = selector ? document.querySelector(selector) : null;
    if (targetEl && typeof IntersectionObserver !== "undefined") {
      this.setVisible(false);
      this.observer = new IntersectionObserver(
        (entries) => {
          let visible: boolean;
          if (scrolledPastMode) {
            visible = entries.some(
              (entry) =>
                !entry.isIntersecting && entry.boundingClientRect.bottom < 0,
            );
          } else {
            visible = !entries.some((entry) => entry.isIntersecting);
          }
          this.setVisible(visible);
        },
        { threshold: 0 },
      );
      this.observer.observe(targetEl);
      return;
    }

    if (selector && typeof window !== "undefined") {
      this.setVisible(false);
      this.boundScroll = true;
      window.addEventListener("scroll", this.handleScroll, { passive: true });
      this.updateFromScroll();
      return;
    }

    this.setVisible(true);
  }

  disconnectedCallback() {
    this.observer?.disconnect();
    this.observer = null;
    if (this.boundScroll && typeof window !== "undefined") {
      window.removeEventListener("scroll", this.handleScroll);
      this.boundScroll = false;
    }
    this.removeEventListener("click", this.handleClick);
  }

  private setVisible(visible: boolean) {
    const useClassMode = this.getAttribute("mode") === "scrolled-past";
    if (useClassMode) {
      this.classList.toggle("is-visible", visible);
      this.inert = !visible;
      this.setAttribute("aria-hidden", String(!visible));
      this.toggleAttribute("data-visible", visible);
    } else {
      this.hidden = !visible;
      this.classList.toggle("is-visible", visible);
      this.toggleAttribute("data-visible", visible);
    }
  }

  private updateFromScroll() {
    this.scrollTicking = false;
    const selector = this.getAttribute("target");
    const targetEl = selector ? document.querySelector(selector) : null;
    if (targetEl) {
      this.setVisible(targetEl.getBoundingClientRect().bottom < 0);
    } else if (typeof window !== "undefined") {
      this.setVisible(window.scrollY > 300);
    }
  }

  private handleScroll = () => {
    if (!this.scrollTicking && typeof window !== "undefined") {
      this.scrollTicking = true;
      window.requestAnimationFrame(() => this.updateFromScroll());
    }
  };

  private handleClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element) || !target.closest("[data-atc-action]")) {
      return;
    }

    const cancelled = !this.dispatchEvent(
      new CustomEvent("addtocart", {
        bubbles: true,
        cancelable: true,
        detail: { sku: this.getAttribute("sku") ?? "" },
      }),
    );
    if (cancelled || !this.hasAttribute("auto-submit")) {
      return;
    }

    const selector = this.getAttribute("target");
    const targetForm = selector ? document.querySelector(selector) : null;
    if (!targetForm) {
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    const submitSelector =
      this.getAttribute("submit-selector") ??
      '.single_add_to_cart_button, button[type="submit"], input[type="submit"]';
    const submitBtn = targetForm.querySelector<
      HTMLButtonElement | HTMLInputElement
    >(submitSelector);
    const isDisabled = submitBtn
      ? submitBtn.disabled || submitBtn.classList.contains("disabled")
      : true;

    if (isDisabled || !submitBtn) {
      targetForm.scrollIntoView({ behavior: "smooth", block: "center" });
      const firstInput = targetForm.querySelector<HTMLElement>(
        '.variations select, select, input:not([type="hidden"])',
      );
      firstInput?.focus({ preventScroll: true });
      return;
    }

    event.preventDefault();
    submitBtn.click();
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
