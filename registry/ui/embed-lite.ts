/**
 * `<sc-embed-lite>` — Zero-React, zero-Lit click-to-load iframe facade.
 * Preconnects the embed origin on hover/focus and swaps the poster for a live
 * `<iframe>` on click of `[data-embed-play]` (or any `<button>`), saving
 * hundreds of KB on initial load for YouTube, Vimeo, and third-party embeds.
 */
const warmedOrigins = new Set<string>();

function preconnectOrigin(src: string) {
  try {
    const url = new URL(src, window.location.origin);
    if (
      (url.protocol === "https:" || url.protocol === "http:") &&
      !warmedOrigins.has(url.origin)
    ) {
      warmedOrigins.add(url.origin);
      const link = document.createElement("link");
      link.rel = "preconnect";
      link.href = url.origin;
      link.crossOrigin = "anonymous";
      document.head.appendChild(link);
    }
  } catch {
    // Ignore malformed URLs.
  }
}

export class ScEmbedLiteElement extends HTMLElement {
  private loaded = false;

  connectedCallback() {
    this.addEventListener("pointerenter", this.handleWarm);
    this.addEventListener("focusin", this.handleWarm);
    this.addEventListener("click", this.handleClick);
  }

  disconnectedCallback() {
    this.removeEventListener("pointerenter", this.handleWarm);
    this.removeEventListener("focusin", this.handleWarm);
    this.removeEventListener("click", this.handleClick);
  }

  private getEmbedSrc(): string {
    return (
      this.getAttribute("src") ??
      this.getAttribute("data-embed-src") ??
      ""
    ).trim();
  }

  private handleWarm = () => {
    const src = this.getEmbedSrc();
    if (src) preconnectOrigin(src);
  };

  private handleClick = (event: Event) => {
    if (this.loaded) return;
    const target = event.target;
    if (!(target instanceof Element)) return;
    const trigger = target.closest<HTMLElement>("[data-embed-play], button");
    if (!trigger || !this.contains(trigger)) return;

    const src = this.getEmbedSrc();
    if (!src) return;
    this.loaded = true;

    const iframe = document.createElement("iframe");
    iframe.src = src;
    iframe.title =
      this.getAttribute("title") ??
      trigger.getAttribute("aria-label") ??
      "Embedded media";
    iframe.setAttribute("frameborder", "0");
    iframe.setAttribute(
      "allow",
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
    );
    iframe.setAttribute("allowfullscreen", "");
    iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    iframe.style.cssText =
      "position:absolute;inset:0;inline-size:100%;block-size:100%;border:0;";

    this.innerHTML = "";
    this.appendChild(iframe);
    this.setAttribute("data-loaded", "");
    this.dispatchEvent(
      new CustomEvent("embedload", { bubbles: true, detail: { src } }),
    );
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-embed-lite")
) {
  customElements.define("sc-embed-lite", ScEmbedLiteElement);
}

export const embedLiteClasses = {
  root: "relative block aspect-video w-full overflow-hidden rounded-[var(--radius-lg)] bg-muted",
  poster: "size-full object-cover",
  play: "absolute inset-0 m-auto inline-flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
} as const;
