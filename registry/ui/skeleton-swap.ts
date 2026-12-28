/**
 * `<sc-skeleton-swap>` — Zero-React Light DOM zero-CLS skeleton-to-content handover.
 * Toggle `loaded` attribute (or call `setLoaded(true)`) to swap `[slot="skeleton"]`
 * with `[slot="content"]` using View Transitions or a reduced-motion-safe crossfade.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScSkeletonSwapElement extends BaseHTMLElement {
  static get observedAttributes(): string[] {
    return ["loaded"];
  }

  connectedCallback() {
    this.style.display = "block";
    this.sync(false);
  }

  attributeChangedCallback() {
    if (this.isConnected) this.sync(true);
  }

  public setLoaded(loaded: boolean): void {
    this.toggleAttribute("loaded", loaded);
  }

  private sync(animate: boolean): void {
    const isLoaded = this.hasAttribute("loaded");
    const skel = this.querySelector<HTMLElement>(
      '[data-slot="skeleton"], [slot="skeleton"]',
    );
    const content = this.querySelector<HTMLElement>(
      '[data-slot="content"], [slot="content"]',
    );

    const apply = () => {
      if (skel) skel.hidden = isLoaded;
      if (content) {
        content.hidden = !isLoaded;
        if (isLoaded) content.classList.add("ui-skeleton-swap");
      }
      this.setAttribute("aria-busy", isLoaded ? "false" : "true");
    };

    const reduced =
      typeof window !== "undefined" &&
      !!window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => unknown;
    };

    if (animate && !reduced && typeof doc.startViewTransition === "function") {
      doc.startViewTransition(apply);
    } else {
      apply();
    }
  }
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-skeleton-swap")
) {
  customElements.define("sc-skeleton-swap", ScSkeletonSwapElement);
}

export const skeletonSwapClasses = {
  root: "block w-full",
} as const;
