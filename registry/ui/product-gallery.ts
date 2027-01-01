/**
 * `<sc-product-gallery>` — Zero-React Light DOM product image gallery.
 * Switches `[data-gallery-stage]` image (src, srcset, alt) from `[data-gallery-thumb]`
 * buttons with `aria-pressed`, `aria-current`, `data-active`, `is-active`, optional
 * hover zoom (`[data-gallery-zoom-toggle]` + `[data-gallery-stage-wrap]`), optional
 * native `<dialog data-gallery-lightbox>` with prev/next/counter/close, RTL-aware
 * arrow keys, and `slidechange` event.
 */
import { BaseHTMLElement, sanitizeMediaUrl } from "../lib/element";
export class ScProductGalleryElement extends BaseHTMLElement {
  private index = 0;
  private zoomEnabled = false;

  connectedCallback() {
    const thumbs = this.getThumbs();
    const initial = thumbs.findIndex(
      (t) =>
        t.getAttribute("aria-current") === "true" ||
        t.getAttribute("aria-pressed") === "true" ||
        t.hasAttribute("data-active"),
    );
    this.select(initial >= 0 ? initial : 0, false);

    const zoomBtn = this.querySelector<HTMLButtonElement>(
      "[data-gallery-zoom-toggle]",
    );
    this.zoomEnabled = zoomBtn?.getAttribute("aria-pressed") === "true";

    this.addEventListener("click", this.handleClick);
    this.addEventListener("keydown", this.handleKeyDown);

    const stageWrap = this.getStageWrap();
    if (stageWrap) {
      stageWrap.addEventListener("mousemove", this.handleStageMouseMove);
      stageWrap.addEventListener("mouseleave", this.handleStageMouseLeave);
    }
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.handleClick);
    this.removeEventListener("keydown", this.handleKeyDown);

    const stageWrap = this.getStageWrap();
    if (stageWrap) {
      stageWrap.removeEventListener("mousemove", this.handleStageMouseMove);
      stageWrap.removeEventListener("mouseleave", this.handleStageMouseLeave);
    }
  }

  private getThumbs(): HTMLButtonElement[] {
    return Array.from(
      this.querySelectorAll<HTMLButtonElement>("[data-gallery-thumb]"),
    );
  }

  private getStageImage(): HTMLImageElement | null {
    return this.querySelector<HTMLImageElement>("[data-gallery-stage]");
  }

  private getStageWrap(): HTMLElement | null {
    return (
      this.querySelector<HTMLElement>("[data-gallery-stage-wrap]") ??
      this.getStageImage()?.parentElement ??
      null
    );
  }

  private getLightbox(): HTMLDialogElement | null {
    return this.querySelector<HTMLDialogElement>("[data-gallery-lightbox]");
  }

  select(nextIndex: number, emit = true) {
    const thumbs = this.getThumbs();
    if (thumbs.length === 0) return;

    this.index = ((nextIndex % thumbs.length) + thumbs.length) % thumbs.length;
    const activeThumb = thumbs[this.index];
    const src =
      activeThumb?.getAttribute("data-src") ??
      activeThumb?.getAttribute("data-full-src") ??
      "";
    const alt = activeThumb?.getAttribute("data-alt") ?? "";
    const srcset = activeThumb?.getAttribute("data-srcset") ?? "";

    const stage = this.getStageImage();
    if (stage) {
      const safeSrc = sanitizeMediaUrl(src);
      if (safeSrc) stage.src = safeSrc;
      if (srcset) {
        stage.srcset = srcset;
      } else if (activeThumb?.hasAttribute("data-srcset")) {
        stage.removeAttribute("srcset");
      }
      stage.alt = alt;
    }

    const caption = this.querySelector<HTMLElement>("[data-gallery-caption]");
    if (caption) {
      caption.textContent = alt;
    }

    thumbs.forEach((btn, i) => {
      const isCurrent = i === this.index;
      btn.setAttribute("aria-pressed", String(isCurrent));
      btn.setAttribute("aria-current", isCurrent ? "true" : "false");
      btn.toggleAttribute("data-active", isCurrent);
      btn.classList.toggle("is-active", isCurrent);
    });

    const lightbox = this.getLightbox();
    if (lightbox?.open) {
      this.syncLightbox();
    }

    if (emit) {
      this.dispatchEvent(
        new CustomEvent("slidechange", {
          bubbles: true,
          detail: { index: this.index, src },
        }),
      );
    }
  }

  openLightbox() {
    const lightbox = this.getLightbox();
    if (!lightbox || typeof lightbox.showModal !== "function") return;
    this.syncLightbox();
    if (!lightbox.open) {
      lightbox.showModal();
    }
  }

  closeLightbox() {
    const lightbox = this.getLightbox();
    if (lightbox?.open) {
      lightbox.close();
    }
  }

  private syncLightbox() {
    const lightbox = this.getLightbox();
    if (!lightbox) return;
    const thumbs = this.getThumbs();
    const stage = this.getStageImage();
    const current = thumbs[this.index];
    const lbImg = lightbox.querySelector<HTMLImageElement>(
      "[data-gallery-lightbox-img]",
    );
    const lbCounter = lightbox.querySelector<HTMLElement>(
      "[data-gallery-lightbox-counter]",
    );
    if (lbImg) {
      const nextSrc = sanitizeMediaUrl(
        current?.getAttribute("data-src") ??
          current?.getAttribute("data-full-src") ??
          stage?.src ??
          "",
      );
      if (nextSrc) lbImg.src = nextSrc;
      lbImg.alt = current?.getAttribute("data-alt") ?? stage?.alt ?? "";
    }
    if (lbCounter) {
      const total = Math.max(1, thumbs.length);
      lbCounter.textContent = `${this.index + 1} / ${total}`;
    }
  }

  private resetZoomTransform() {
    const stage = this.getStageImage();
    if (!stage) return;
    stage.style.transform = "";
    stage.style.transformOrigin = "";
  }

  private handleStageMouseMove = (event: MouseEvent) => {
    if (!this.zoomEnabled) return;
    const stageWrap = this.getStageWrap();
    const stage = this.getStageImage();
    if (!stageWrap || !stage) return;
    const rect = stageWrap.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const xPct = Math.max(
      0,
      Math.min(100, ((event.clientX - rect.left) / rect.width) * 100),
    );
    const yPct = Math.max(
      0,
      Math.min(100, ((event.clientY - rect.top) / rect.height) * 100),
    );
    stage.style.transformOrigin = `${xPct.toFixed(1)}% ${yPct.toFixed(1)}%`;
    stage.style.transform = "scale(1.75)";
  };

  private handleStageMouseLeave = () => {
    this.resetZoomTransform();
  };

  private handleClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const thumb = target.closest<HTMLButtonElement>("[data-gallery-thumb]");
    if (thumb) {
      const idx = this.getThumbs().indexOf(thumb);
      if (idx >= 0) this.select(idx);
      return;
    }

    const zoomBtn = target.closest<HTMLButtonElement>(
      "[data-gallery-zoom-toggle]",
    );
    if (zoomBtn) {
      this.zoomEnabled = !this.zoomEnabled;
      zoomBtn.setAttribute("aria-pressed", String(this.zoomEnabled));
      this.dataset.zoomEnabled = String(this.zoomEnabled);
      if (!this.zoomEnabled) {
        this.resetZoomTransform();
      }
      return;
    }

    if (target.closest("[data-gallery-lightbox-open]")) {
      this.openLightbox();
      return;
    }

    if (target.closest("[data-gallery-close], [data-bc-dialog-close]")) {
      this.closeLightbox();
      return;
    }

    if (target.closest("[data-gallery-prev]")) {
      this.select(this.index - 1);
      return;
    }

    if (target.closest("[data-gallery-next]")) {
      this.select(this.index + 1);
      return;
    }

    const stage = this.getStageImage();
    if (stage && target === stage && this.getLightbox() && !this.zoomEnabled) {
      this.openLightbox();
      return;
    }

    const lightbox = this.getLightbox();
    if (lightbox && target === lightbox && event instanceof MouseEvent) {
      const rect = lightbox.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) {
        this.closeLightbox();
      }
    }
  };

  private handleKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    const isRtl =
      document.documentElement.dir === "rtl" ||
      getComputedStyle(this).direction === "rtl";
    const step = event.key === "ArrowRight" ? (isRtl ? -1 : 1) : isRtl ? 1 : -1;
    event.preventDefault();
    this.select(this.index + step);

    const target = event.target;
    if (target instanceof Element && target.closest("[data-gallery-thumb]")) {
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
