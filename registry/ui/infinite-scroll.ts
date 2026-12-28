/**
 * `<sc-infinite-scroll>` — Zero-React Light DOM progressive feed loader.
 * Dispatches `loadmore` when `[data-sentinel]` intersects (unless `manual` is set)
 * or when `[data-load-more]` is clicked, honoring `loading` and `done` attributes.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScInfiniteScrollElement extends BaseHTMLElement {
  private observer: IntersectionObserver | null = null;

  connectedCallback() {
    this.addEventListener("click", this.handleClick);
    const sentinel = this.querySelector<HTMLElement>("[data-sentinel]");
    if (
      sentinel &&
      !this.hasAttribute("manual") &&
      typeof IntersectionObserver !== "undefined"
    ) {
      this.observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            this.triggerLoad();
          }
        },
        { rootMargin: "0px 0px 120px 0px" },
      );
      this.observer.observe(sentinel);
    }
  }

  disconnectedCallback() {
    this.observer?.disconnect();
    this.observer = null;
    this.removeEventListener("click", this.handleClick);
  }

  get loading(): boolean {
    return this.hasAttribute("loading");
  }

  set loading(value: boolean) {
    this.toggleAttribute("loading", value);
    this.setAttribute("aria-busy", String(value));
  }

  get done(): boolean {
    return this.hasAttribute("done");
  }

  set done(value: boolean) {
    this.toggleAttribute("done", value);
    const btn = this.querySelector<HTMLButtonElement>("[data-load-more]");
    if (btn) {
      btn.hidden = value;
    }
  }

  triggerLoad() {
    if (this.loading || this.done) return;
    this.dispatchEvent(new CustomEvent("loadmore", { bubbles: true }));
  }

  private handleClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element) || !target.closest("[data-load-more]")) {
      return;
    }
    this.triggerLoad();
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-infinite-scroll")
) {
  customElements.define("sc-infinite-scroll", ScInfiniteScrollElement);
}

export const infiniteScrollClasses = {
  root: "flex flex-col gap-3 text-start",
  list: "m-0 flex list-none flex-col gap-2 p-0",
} as const;
