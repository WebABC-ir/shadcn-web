/**
 * `<sc-lightbox>` — Zero-React, Top-Layer `<dialog>` Light DOM media/gallery viewer.
 * Triggers on `[data-lightbox-src]` buttons, supports RTL-aware ArrowLeft/ArrowRight
 * navigation, Escape close, and dispatches `indexchange`.
 */
import { BaseHTMLElement, sanitizeMediaUrl } from "../lib/element";
export class ScLightboxElement extends BaseHTMLElement {
  private currentIndex = 0;

  connectedCallback() {
    this.addEventListener("click", this.handleClick);
    this.addEventListener("keydown", this.handleKeyDown);
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.handleClick);
    this.removeEventListener("keydown", this.handleKeyDown);
  }

  private getItems(): HTMLElement[] {
    return Array.from(
      this.querySelectorAll<HTMLElement>("[data-lightbox-src]"),
    );
  }

  private getDialog(): HTMLDialogElement | null {
    return this.querySelector<HTMLDialogElement>("dialog");
  }

  open(index: number) {
    const items = this.getItems();
    const dialog = this.getDialog();
    if (!dialog || items.length === 0) return;

    this.currentIndex = ((index % items.length) + items.length) % items.length;
    this.renderCurrent(items);
    if (!dialog.open) {
      dialog.showModal();
    }
    this.dispatchEvent(
      new CustomEvent("indexchange", {
        bubbles: true,
        detail: { index: this.currentIndex },
      }),
    );
  }

  close() {
    const dialog = this.getDialog();
    if (dialog?.open) {
      dialog.close();
    }
  }

  next() {
    this.open(this.currentIndex + 1);
  }

  prev() {
    this.open(this.currentIndex - 1);
  }

  private renderCurrent(items: HTMLElement[]) {
    const item = items[this.currentIndex];
    if (!item) return;
    const src = item.getAttribute("data-lightbox-src") ?? "";
    const alt = item.getAttribute("data-lightbox-alt") ?? "";
    const caption = item.getAttribute("data-lightbox-caption") ?? alt;

    const img = this.querySelector<HTMLImageElement>("[data-lightbox-image]");
    if (img) {
      const safeSrc = sanitizeMediaUrl(src);
      if (safeSrc) img.src = safeSrc;
      img.alt = alt;
    }
    const captionEl = this.querySelector<HTMLElement>(
      "[data-lightbox-caption-text]",
    );
    if (captionEl) {
      captionEl.textContent = caption;
    }
    const counterEl = this.querySelector<HTMLElement>(
      "[data-lightbox-counter]",
    );
    if (counterEl) {
      counterEl.textContent = `${this.currentIndex + 1} / ${items.length}`;
    }
  }

  private handleClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    if (target.closest("[data-lightbox-close]")) {
      this.close();
      return;
    }
    if (target.closest("[data-lightbox-prev]")) {
      this.prev();
      return;
    }
    if (target.closest("[data-lightbox-next]")) {
      this.next();
      return;
    }

    const trigger = target.closest<HTMLElement>("[data-lightbox-src]");
    if (trigger) {
      const items = this.getItems();
      const idx = items.indexOf(trigger);
      if (idx >= 0) this.open(idx);
    }
  };

  private handleKeyDown = (event: KeyboardEvent) => {
    const dialog = this.getDialog();
    if (!dialog?.open) return;
    const isRtl = getComputedStyle(this).direction === "rtl";
    if (event.key === "ArrowRight") {
      event.preventDefault();
      if (isRtl) this.prev();
      else this.next();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      if (isRtl) this.next();
      else this.prev();
    }
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-lightbox")
) {
  customElements.define("sc-lightbox", ScLightboxElement);
}

export const lightboxClasses = {
  root: "block text-start",
  dialog:
    "m-auto max-w-2xl rounded-[var(--radius-lg)] border border-border bg-background p-4 text-foreground shadow-[var(--popover-shadow)] backdrop:bg-black/60",
  image: "max-h-[70vh] w-full rounded-[var(--radius-md)] object-contain",
} as const;
