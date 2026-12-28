/**
 * `<sc-streaming-text>` — Zero-React Light DOM token-by-token text reveal with caret.
 * Respects `prefers-reduced-motion: reduce` by rendering the full string immediately.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScStreamingTextElement extends BaseHTMLElement {
  private rafId: number | null = null;
  private caretEl: HTMLSpanElement | null = null;
  private textNode: Text | null = null;

  static get observedAttributes(): string[] {
    return ["text", "speed"];
  }

  connectedCallback() {
    if (!this.hasAttribute("aria-live"))
      this.setAttribute("aria-live", "polite");
    const initial = this.getAttribute("text");
    if (initial) {
      this.stream(initial);
    }
  }

  disconnectedCallback() {
    this.stop();
  }

  attributeChangedCallback(
    name: string,
    _old: string | null,
    next: string | null,
  ) {
    if (name === "text" && next !== null && this.isConnected) {
      this.stream(next);
    }
  }

  public stop(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.removeAttribute("data-streaming");
    this.caretEl?.remove();
    this.caretEl = null;
  }

  public stream(fullText: string): void {
    this.stop();
    const reduced =
      typeof window !== "undefined" &&
      !!window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    if (reduced || !fullText) {
      this.textContent = fullText;
      this.dispatchEvent(new CustomEvent("streamdone", { bubbles: true }));
      return;
    }

    const charsPerSec = Math.max(15, Number(this.getAttribute("speed")) || 90);
    this.textNode = document.createTextNode("");
    this.caretEl = document.createElement("span");
    this.caretEl.className = "sc-stream-caret";
    this.caretEl.setAttribute("aria-hidden", "true");
    this.caretEl.style.cssText =
      "display:inline-block;inline-size:2px;block-size:1em;margin-inline-start:2px;vertical-align:-0.12em;background:currentColor;";
    this.replaceChildren(this.textNode, this.caretEl);
    this.setAttribute("data-streaming", "");

    const start = performance.now();
    const step = (now: number) => {
      const count = Math.min(
        fullText.length,
        Math.floor(((now - start) / 1000) * charsPerSec),
      );
      if (this.textNode) this.textNode.nodeValue = fullText.slice(0, count);
      if (count >= fullText.length) {
        this.stop();
        this.textContent = fullText;
        this.dispatchEvent(new CustomEvent("streamdone", { bubbles: true }));
        return;
      }
      this.rafId = requestAnimationFrame(step);
    };
    this.rafId = requestAnimationFrame(step);
  }
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-streaming-text")
) {
  customElements.define("sc-streaming-text", ScStreamingTextElement);
}

export const streamingTextClasses = {
  root: "inline whitespace-pre-wrap text-sm leading-relaxed text-foreground",
} as const;
