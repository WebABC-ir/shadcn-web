/**
 * `<sc-quick-view>` — Zero-React, Top-Layer `<dialog>` product quick-view modal.
 * Populates dialog slots from `[data-quick-view-trigger]` attributes (`data-title`,
 * `data-price`, `data-description`, `data-image`) and dispatches `quickviewopen`.
 */
import { BaseHTMLElement, sanitizeMediaUrl } from "../lib/element";
export class ScQuickViewElement extends BaseHTMLElement {
  connectedCallback() {
    this.addEventListener("click", this.handleClick);
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.handleClick);
  }

  private getDialog(): HTMLDialogElement | null {
    return this.querySelector<HTMLDialogElement>("dialog");
  }

  openFromTrigger(trigger: HTMLElement) {
    const dialog = this.getDialog();
    if (!dialog) return;

    const title = trigger.getAttribute("data-title") ?? "";
    const price = trigger.getAttribute("data-price") ?? "";
    const description = trigger.getAttribute("data-description") ?? "";
    const image = trigger.getAttribute("data-image") ?? "";

    const titleEl = dialog.querySelector<HTMLElement>("[data-qv-title]");
    if (titleEl) titleEl.textContent = title;

    const priceEl = dialog.querySelector<HTMLElement>("[data-qv-price]");
    if (priceEl) priceEl.textContent = price;

    const descEl = dialog.querySelector<HTMLElement>("[data-qv-description]");
    if (descEl) descEl.textContent = description;

    const imgEl = dialog.querySelector<HTMLImageElement>("[data-qv-image]");
    const safeImage = sanitizeMediaUrl(image);
    if (imgEl && safeImage) {
      imgEl.src = safeImage;
      imgEl.alt = title;
    }

    if (!dialog.open) {
      dialog.showModal();
    }

    this.dispatchEvent(
      new CustomEvent("quickviewopen", {
        bubbles: true,
        detail: { title, price },
      }),
    );
  }

  close() {
    const dialog = this.getDialog();
    if (dialog?.open) dialog.close();
  }

  private handleClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    if (target.closest("[data-quick-view-close]")) {
      this.close();
      return;
    }

    const trigger = target.closest<HTMLElement>("[data-quick-view-trigger]");
    if (trigger) {
      this.openFromTrigger(trigger);
    }
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-quick-view")
) {
  customElements.define("sc-quick-view", ScQuickViewElement);
}

export const quickViewClasses = {
  root: "block text-start",
  dialog:
    "m-auto w-[min(calc(100vw-2rem),32rem)] rounded-[var(--radius-lg)] border border-border bg-background p-5 text-start text-foreground shadow-[var(--popover-shadow)] backdrop:bg-black/60",
} as const;
