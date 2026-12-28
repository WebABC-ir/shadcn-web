/**
 * `<sc-typed>` — Zero-React, zero-Lit Light DOM rotating/typing text element.
 * Cycles through JSON-encoded `words` attribute while automatically pausing
 * offscreen (`IntersectionObserver`), on hidden tabs (`visibilitychange`), and
 * disabling motion under `prefers-reduced-motion: reduce`.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScTypedElement extends BaseHTMLElement {
  private words: string[] = [];
  private wordIdx = 0;
  private charIdx = 0;
  private deleting = true;
  private timer: ReturnType<typeof setTimeout> | null = null;
  private inView = true;
  private observer: IntersectionObserver | null = null;

  connectedCallback() {
    if (
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const raw = this.getAttribute("words");
    if (!raw) return;

    try {
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        this.words = parsed.map((w) => String(w)).filter((w) => w.length > 0);
      }
    } catch {
      return;
    }

    if (this.words.length < 2) return;

    this.wordIdx = 0;
    this.charIdx = this.words[0]?.length ?? 0;
    this.deleting = true;

    document.addEventListener("visibilitychange", this.sync);
    if (typeof IntersectionObserver !== "undefined") {
      this.observer = new IntersectionObserver(
        (entries) => {
          this.inView = Boolean(entries[0]?.isIntersecting);
          this.sync();
        },
        { threshold: 0.01 },
      );
      this.observer.observe(this);
    } else {
      this.schedule(this.getNumAttr("hold-delay", 1600));
    }
  }

  disconnectedCallback() {
    document.removeEventListener("visibilitychange", this.sync);
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
    if (this.timer !== null) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  private getNumAttr(name: string, fallback: number): number {
    const val = Number(this.getAttribute(name));
    return Number.isFinite(val) && val > 0 ? val : fallback;
  }

  private schedule(ms: number) {
    if (this.timer !== null) clearTimeout(this.timer);
    if (!this.inView || document.hidden) {
      this.timer = null;
      return;
    }
    this.timer = setTimeout(this.tick, ms);
  }

  private sync = () => {
    if (this.inView && !document.hidden) {
      if (this.timer === null) {
        this.schedule(320);
      }
    } else if (this.timer !== null) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  };

  private tick = () => {
    this.timer = null;
    if (!this.inView || document.hidden) return;
    const current = this.words[this.wordIdx] ?? "";
    const typeSpeed = this.getNumAttr("type-speed", 75);
    const deleteSpeed = this.getNumAttr("delete-speed", 45);
    const holdDelay = this.getNumAttr("hold-delay", 1800);

    if (this.deleting) {
      this.charIdx -= 1;
      this.textContent = current.slice(0, Math.max(0, this.charIdx));
      if (this.charIdx <= 0) {
        this.deleting = false;
        this.wordIdx = (this.wordIdx + 1) % this.words.length;
        this.schedule(320);
        return;
      }
      this.schedule(deleteSpeed);
    } else {
      this.charIdx += 1;
      this.textContent = current.slice(0, this.charIdx);
      if (this.charIdx >= current.length) {
        this.deleting = true;
        this.schedule(holdDelay);
        return;
      }
      this.schedule(typeSpeed);
    }
  };
}

if (typeof customElements !== "undefined" && !customElements.get("sc-typed")) {
  customElements.define("sc-typed", ScTypedElement);
}

export const typedClasses = {
  root: "inline",
  cursor:
    "ms-0.5 inline-block h-[1em] w-[2px] animate-pulse bg-current align-middle",
} as const;
