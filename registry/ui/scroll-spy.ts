/**
 * `<sc-scroll-spy>` — Zero-React Light DOM horizontal or vertical section spy nav.
 * Observes linked section IDs via IntersectionObserver and updates `[data-spy-link]`
 * (`aria-current="location"`, `data-active`), dispatching `spychange`.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScScrollSpyElement extends BaseHTMLElement {
  private observer: IntersectionObserver | null = null;

  connectedCallback() {
    const links = this.getLinks();
    if (links.length > 0 && !links.some((l) => l.hasAttribute("data-active"))) {
      const firstId = this.getTargetId(links[0]);
      if (firstId) this.setActive(firstId, false);
    }

    this.addEventListener("click", this.handleClick);

    if (typeof IntersectionObserver !== "undefined") {
      this.observer = new IntersectionObserver(
        (entries) => {
          const visible = entries.find((e) => e.isIntersecting);
          if (visible?.target.id) {
            this.setActive(visible.target.id);
          }
        },
        { rootMargin: "0px 0px -65% 0px", threshold: 0 },
      );

      for (const link of links) {
        const id = this.getTargetId(link);
        const section = id ? document.getElementById(id) : null;
        if (section) this.observer.observe(section);
      }
    }
  }

  disconnectedCallback() {
    this.observer?.disconnect();
    this.observer = null;
    this.removeEventListener("click", this.handleClick);
  }

  private getLinks(): HTMLAnchorElement[] {
    return Array.from(
      this.querySelectorAll<HTMLAnchorElement>("[data-spy-link]"),
    );
  }

  private getTargetId(link: HTMLAnchorElement): string {
    const href = link.getAttribute("href") ?? "";
    return href.startsWith("#") ? href.slice(1) : "";
  }

  setActive(id: string, emit = true) {
    for (const link of this.getLinks()) {
      const active = this.getTargetId(link) === id;
      link.toggleAttribute("data-active", active);
      if (active) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    }

    if (emit) {
      this.dispatchEvent(
        new CustomEvent("spychange", {
          bubbles: true,
          detail: { id },
        }),
      );
    }
  }

  private handleClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const link = target.closest<HTMLAnchorElement>("[data-spy-link]");
    if (!link) return;
    const id = this.getTargetId(link);
    if (id) this.setActive(id);
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-scroll-spy")
) {
  customElements.define("sc-scroll-spy", ScScrollSpyElement);
}

export const scrollSpyClasses = {
  root: "block text-start",
  list: "flex flex-wrap items-center gap-1 rounded-[var(--radius-control)] border border-border bg-muted p-1",
  link: "inline-flex items-center rounded-[var(--radius-sm)] px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground data-[active]:bg-background data-[active]:text-foreground data-[active]:shadow-[var(--surface-shadow)]",
} as const;
