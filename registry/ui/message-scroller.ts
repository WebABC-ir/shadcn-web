/**
 * `<sc-message-scroller>` — Zero-React Light DOM streaming-safe thread scroller.
 * Mirrors shadcn/ui 2026 MessageScroller: auto-follows streaming updates while
 * pinned to the bottom, disengages cleanly when the user scrolls up, toggles an
 * optional `[data-scroll-bottom]` button, and preserves scroll position when
 * prepending older messages via `preserveScrollOnPrepend(fn)`.
 */
import { BaseHTMLElement } from "../lib/element";

export class ScMessageScrollerElement extends BaseHTMLElement {
  private viewport: HTMLElement | null = null;
  private jumpBtn: HTMLElement | null = null;
  private observer: MutationObserver | null = null;
  private pinned = true;

  connectedCallback() {
    this.viewport =
      this.querySelector<HTMLElement>("[data-scroller-viewport]") ?? this;
    this.jumpBtn = this.querySelector<HTMLElement>("[data-scroll-bottom]");
    this.setAttribute("data-pinned", "true");

    this.viewport.addEventListener("scroll", this.onScroll, { passive: true });
    this.jumpBtn?.addEventListener("click", this.onJumpClick);

    if (typeof MutationObserver !== "undefined") {
      this.observer = new MutationObserver(() => {
        if (this.pinned) this.scrollToBottom(false);
      });
      this.observer.observe(this.viewport, {
        childList: true,
        subtree: true,
        characterData: true,
      });
    }
    this.syncJumpButton();
  }

  disconnectedCallback() {
    this.viewport?.removeEventListener("scroll", this.onScroll);
    this.jumpBtn?.removeEventListener("click", this.onJumpClick);
    this.observer?.disconnect();
    this.observer = null;
  }

  public scrollToBottom(smooth = true): void {
    if (!this.viewport) return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    this.viewport.scrollTo({
      top: this.viewport.scrollHeight,
      behavior: smooth && !reduced ? "smooth" : "auto",
    });
    this.pinned = true;
    this.setAttribute("data-pinned", "true");
    this.syncJumpButton();
  }

  public preserveScrollOnPrepend(prependFn: () => void): void {
    if (!this.viewport) {
      prependFn();
      return;
    }
    const prevHeight = this.viewport.scrollHeight;
    const prevTop = this.viewport.scrollTop;
    prependFn();
    const delta = this.viewport.scrollHeight - prevHeight;
    this.viewport.scrollTop = prevTop + delta;
  }

  private onScroll = () => {
    if (!this.viewport) return;
    const threshold = Number(this.getAttribute("threshold")) || 48;
    const gap =
      this.viewport.scrollHeight -
      this.viewport.scrollTop -
      this.viewport.clientHeight;
    this.pinned = gap <= threshold;
    this.setAttribute("data-pinned", this.pinned ? "true" : "false");
    this.syncJumpButton();
  };

  private onJumpClick = () => {
    this.scrollToBottom(true);
  };

  private syncJumpButton(): void {
    if (!this.jumpBtn) return;
    this.jumpBtn.hidden = this.pinned;
  }
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-message-scroller")
) {
  customElements.define("sc-message-scroller", ScMessageScrollerElement);
}

export const messageScrollerPresets = {
  root: "relative flex flex-col overflow-hidden",
  viewport: "flex-1 overflow-y-auto overscroll-contain p-4 space-y-4",
  jumpButton:
    "absolute bottom-3 inset-inline-end-3 inline-flex items-center gap-1.5 rounded-full border border-border bg-background/95 px-3 py-1.5 text-xs font-medium text-foreground shadow-md backdrop-blur-sm transition-opacity hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
} as const;
