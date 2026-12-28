/**
 * `<sc-blur-up-image>` — Zero-React Light DOM progressive blur-up image wrapper.
 * Adds `data-loaded` once the inner `<img>` finishes decoding (or immediately if
 * already cached) and dispatches `imageloaded`.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScBlurUpImageElement extends BaseHTMLElement {
  private img: HTMLImageElement | null = null;

  connectedCallback() {
    this.img = this.querySelector("img");
    if (!this.img) return;

    if (this.img.complete && this.img.naturalWidth > 0) {
      this.markLoaded();
      return;
    }

    this.img.addEventListener("load", this.handleLoad);
    this.img.addEventListener("error", this.handleLoad);
  }

  disconnectedCallback() {
    this.img?.removeEventListener("load", this.handleLoad);
    this.img?.removeEventListener("error", this.handleLoad);
  }

  private handleLoad = () => {
    this.markLoaded();
  };

  private markLoaded() {
    if (this.hasAttribute("data-loaded")) return;
    this.setAttribute("data-loaded", "");
    this.dispatchEvent(
      new CustomEvent("imageloaded", {
        bubbles: true,
        detail: { src: this.img?.currentSrc || this.img?.src || "" },
      }),
    );
  }
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-blur-up-image")
) {
  customElements.define("sc-blur-up-image", ScBlurUpImageElement);
}

export const blurUpImageClasses = {
  root: "relative block overflow-hidden rounded-[var(--radius)] bg-muted",
  image: "block h-full w-full object-cover",
} as const;
