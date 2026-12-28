/**
 * `<sc-toc>` — Zero-React Light DOM table-of-contents scroll-spy element.
 * Tracks headings linked by `a[href^="#"]` via IntersectionObserver and marks
 * the active link with `aria-current="location"` and `data-active`.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScTocElement extends BaseHTMLElement {
  private observer: IntersectionObserver | null = null;
  private links = new Map<string, HTMLAnchorElement>();

  connectedCallback() {
    this.links.clear();
    const anchors = this.querySelectorAll<HTMLAnchorElement>('a[href^="#"]');
    const targets: Element[] = [];

    anchors.forEach((anchor) => {
      const id = anchor.getAttribute("href")?.slice(1);
      if (!id) return;
      this.links.set(id, anchor);
      const heading = document.getElementById(id);
      if (heading) targets.push(heading);
    });

    if (targets.length > 0 && typeof IntersectionObserver !== "undefined") {
      this.observer = new IntersectionObserver(
        (entries) => {
          const visible = entries.find((entry) => entry.isIntersecting);
          if (visible?.target.id) {
            this.setActive(visible.target.id);
          }
        },
        { rootMargin: "0px 0px -70% 0px", threshold: 0 },
      );
      for (const el of targets) {
        this.observer.observe(el);
      }
    }

    const firstId = this.links.keys().next().value;
    if (firstId) this.setActive(firstId);
    this.addEventListener("click", this.handleClick);
  }

  disconnectedCallback() {
    this.observer?.disconnect();
    this.observer = null;
    this.removeEventListener("click", this.handleClick);
  }

  setActive(id: string) {
    for (const [linkId, anchor] of this.links) {
      const active = linkId === id;
      anchor.toggleAttribute("data-active", active);
      if (active) {
        anchor.setAttribute("aria-current", "location");
      } else {
        anchor.removeAttribute("aria-current");
      }
    }
  }

  private handleClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const anchor = target.closest<HTMLAnchorElement>('a[href^="#"]');
    const id = anchor?.getAttribute("href")?.slice(1);
    if (id && this.links.has(id)) {
      this.setActive(id);
    }
  };
}

if (typeof customElements !== "undefined" && !customElements.get("sc-toc")) {
  customElements.define("sc-toc", ScTocElement);
}

export const tocClasses = {
  root: "block text-start",
  list: "m-0 flex list-none flex-col gap-1 border-s border-border ps-3 text-xs",
  link: "block py-1 text-muted-foreground transition-colors hover:text-foreground data-[active]:font-semibold data-[active]:text-foreground",
} as const;
