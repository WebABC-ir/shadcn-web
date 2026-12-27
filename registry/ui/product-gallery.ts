/**
 * `<sc-product-gallery>` — Zero-React Light DOM product image gallery.
 * Switches `[data-gallery-stage]` image from `[data-gallery-thumb]` buttons with
 * `aria-pressed`, RTL-aware arrow keys, and dispatches `slidechange`.
 */
export class ScProductGalleryElement extends HTMLElement {
  private index = 0;

  connectedCallback() {
    this.select(0, false);
    this.addEventListener("click", this.handleClick);
    this.addEventListener("keydown", this.handleKeyDown);
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.handleClick);
    this.removeEventListener("keydown", this.handleKeyDown);
  }

  private getThumbs(): HTMLButtonElement[] {
    return Array.from(
      this.querySelectorAll<HTMLButtonElement>("[data-gallery-thumb]"),
    );
  }

  select(nextIndex: number, emit = true) {
    const thumbs = this.getThumbs();
    if (thumbs.length === 0) return;

    this.index = ((nextIndex % thumbs.length) + thumbs.length) % thumbs.length;
    const activeThumb = thumbs[this.index];
    const src = activeThumb?.getAttribute("data-src") ?? "";
    const alt = activeThumb?.getAttribute("data-alt") ?? "";

    const stage = this.querySelector<HTMLImageElement>("[data-gallery-stage]");
    if (stage && src) {
      stage.src = src;
      stage.alt = alt;
    }

    const caption = this.querySelector<HTMLElement>("[data-gallery-caption]");
    if (caption) {
      caption.textContent = alt;
    }

    thumbs.forEach((btn, i) => {
      const isCurrent = i === this.index;
      btn.setAttribute("aria-pressed", String(isCurrent));
      btn.toggleAttribute("data-active", isCurrent);
    });

    if (emit) {
      this.dispatchEvent(
        new CustomEvent("slidechange", {
          bubbles: true,
          detail: { index: this.index, src },
        }),
      );
    }
  }

  private handleClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const thumb = target.closest<HTMLButtonElement>("[data-gallery-thumb]");
    if (!thumb) return;
    const idx = this.getThumbs().indexOf(thumb);
    if (idx >= 0) this.select(idx);
  };

  private handleKeyDown = (event: KeyboardEvent) => {
    const target = event.target;
    if (
      !(target instanceof Element) ||
      !target.closest("[data-gallery-thumb]")
    ) {
      return;
    }
    const isRtl = getComputedStyle(this).direction === "rtl";
    if (event.key === "ArrowRight") {
      event.preventDefault();
      this.select(this.index + (isRtl ? -1 : 1));
      this.getThumbs()[this.index]?.focus();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      this.select(this.index + (isRtl ? 1 : -1));
      this.getThumbs()[this.index]?.focus();
    }
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-product-gallery")
) {
  customElements.define("sc-product-gallery", ScProductGalleryElement);
}

export const productGalleryClasses = {
  root: "flex flex-col gap-3 text-start",
  stage:
    "w-full overflow-hidden rounded-[var(--radius-lg)] border border-border bg-muted/30",
  thumbs: "flex flex-wrap items-center gap-2",
  thumb:
    "inline-flex items-center justify-center rounded-[var(--radius-md)] border border-border bg-background px-2.5 py-1.5 text-xs font-medium text-foreground data-[active]:border-primary data-[active]:ring-2 data-[active]:ring-ring",
} as const;
