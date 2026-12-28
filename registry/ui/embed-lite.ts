/**
 * `<sc-embed-lite>` — Zero-React, zero-Lit click-to-load media facade.
 * Preconnects the embed origin on hover/focus and swaps the poster for a live
 * `<iframe>` or `<video>` on click of `[data-embed-play]` (or any `<button>`),
 * saving hundreds of KB on initial load for YouTube, Vimeo, MP4/WebM, and embeds.
 *
 * When `mode="dialog"` (or a nested `<dialog>` + `[data-embed-slot]` is present),
 * clicking `[data-embed-play]` opens the native `<dialog>` modal, mounts the media
 * inside `[data-embed-slot]`, and unmounts it + restores focus on close.
 */
import { BaseHTMLElement } from "../lib/element";
const warmedOrigins = new Set<string>();
const VIDEO_EXT_RE = /\.(mp4|webm|ogg)(\?|$)/i;

function resolveEmbedUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  try {
    const parsed = new URL(trimmed, window.location.origin);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return "";
    const href = parsed.href;
    const yt = href.match(
      /(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{6,})/,
    );
    if (yt?.[1]) {
      return `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1`;
    }
    const vm = href.match(/vimeo\.com\/(\d+)/);
    if (vm?.[1]) {
      return `https://player.vimeo.com/video/${vm[1]}?autoplay=1`;
    }
    return href;
  } catch {
    return "";
  }
}

function preconnectOrigin(src: string) {
  if (!src || VIDEO_EXT_RE.test(src)) return;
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

function createMediaElement(src: string, title: string, inline: boolean) {
  if (VIDEO_EXT_RE.test(src)) {
    const video = document.createElement("video");
    video.src = src;
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    video.style.cssText = inline
      ? "position:absolute;inset:0;inline-size:100%;block-size:100%;display:block;"
      : "inline-size:100%;aspect-ratio:16/9;display:block;";
    return video;
  }

  const iframe = document.createElement("iframe");
  iframe.src = src;
  iframe.title = title;
  iframe.setAttribute("frameborder", "0");
  iframe.setAttribute(
    "allow",
    "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
  );
  iframe.setAttribute("allowfullscreen", "");
  iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
  iframe.style.cssText = inline
    ? "position:absolute;inset:0;inline-size:100%;block-size:100%;border:0;display:block;"
    : "inline-size:100%;aspect-ratio:16/9;border:0;display:block;";
  return iframe;
}

export class ScEmbedLiteElement extends BaseHTMLElement {
  private loaded = false;
  private lastTrigger: HTMLElement | null = null;
  private boundDialog: HTMLDialogElement | null = null;

  connectedCallback() {
    this.addEventListener("pointerenter", this.handleWarm);
    this.addEventListener("focusin", this.handleWarm);
    this.addEventListener("click", this.handleClick);
  }

  disconnectedCallback() {
    this.removeEventListener("pointerenter", this.handleWarm);
    this.removeEventListener("focusin", this.handleWarm);
    this.removeEventListener("click", this.handleClick);
    if (this.boundDialog) {
      this.boundDialog.removeEventListener("close", this.handleDialogClose);
      this.boundDialog.removeEventListener("click", this.handleDialogClick);
      this.boundDialog = null;
    }
  }

  private getEmbedSrc(trigger?: HTMLElement | null): string {
    const raw =
      trigger?.getAttribute("data-embed-src") ??
      this.getAttribute("src") ??
      this.getAttribute("data-embed-src") ??
      "";
    return resolveEmbedUrl(raw);
  }

  private handleWarm = () => {
    const trigger = this.querySelector<HTMLElement>("[data-embed-play]");
    const src = this.getEmbedSrc(trigger);
    if (src) preconnectOrigin(src);
  };

  private handleDialogClose = () => {
    const slot = this.querySelector<HTMLElement>("[data-embed-slot]");
    slot?.replaceChildren();
    if (this.lastTrigger) {
      this.lastTrigger.focus();
      this.lastTrigger = null;
    }
  };

  private handleDialogClick = (event: Event) => {
    const dlg = this.boundDialog;
    if (!dlg) return;
    const target = event.target;
    if (
      target === dlg ||
      (target instanceof Element && target.closest("[data-embed-close]"))
    ) {
      dlg.close();
    }
  };

  private handleClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const dialog = this.querySelector<HTMLDialogElement>("dialog");
    const slot = this.querySelector<HTMLElement>("[data-embed-slot]");
    const isDialogMode =
      this.getAttribute("mode") === "dialog" || Boolean(dialog && slot);

    const trigger = target.closest<HTMLElement>("[data-embed-play], button");
    if (!trigger || !this.contains(trigger)) return;
    if (dialog && dialog.contains(trigger)) return;

    const src = this.getEmbedSrc(trigger);
    if (!src) return;
    const title =
      this.getAttribute("title") ??
      trigger.getAttribute("aria-label") ??
      "Embedded media";

    if (isDialogMode && dialog && slot) {
      this.lastTrigger = trigger;
      slot.replaceChildren(createMediaElement(src, title, false));
      if (this.boundDialog !== dialog) {
        this.boundDialog = dialog;
        dialog.addEventListener("close", this.handleDialogClose);
        dialog.addEventListener("click", this.handleDialogClick);
      }
      if (typeof dialog.showModal === "function") {
        dialog.showModal();
      }
      this.dispatchEvent(
        new CustomEvent("embedload", { bubbles: true, detail: { src } }),
      );
      return;
    }

    if (this.loaded) return;
    this.loaded = true;
    this.innerHTML = "";
    this.appendChild(createMediaElement(src, title, true));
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
