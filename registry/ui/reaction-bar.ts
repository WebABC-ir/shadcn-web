/**
 * `<sc-reaction-bar>` — Zero-React Light DOM optimistic reaction bar with micro-burst.
 * Place `<button data-reaction="like" data-count="12">👍 <span data-count-el>12</span></button>` children inside.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScReactionBarElement extends BaseHTMLElement {
  connectedCallback() {
    this.addEventListener("click", this.onClick);
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.onClick);
  }

  private onClick = (event: Event) => {
    const btn = (event.target as Element | null)?.closest<HTMLButtonElement>(
      "button[data-reaction]",
    );
    if (!btn || !this.contains(btn)) return;

    const active = btn.getAttribute("aria-pressed") === "true";
    const nextActive = !active;
    const current = Number(btn.dataset.count ?? "0") || 0;
    const nextCount = Math.max(0, current + (nextActive ? 1 : -1));

    btn.setAttribute("aria-pressed", nextActive ? "true" : "false");
    btn.toggleAttribute("data-active", nextActive);
    btn.dataset.count = String(nextCount);

    const countEl = btn.querySelector<HTMLElement>("[data-count-el]");
    if (countEl) countEl.textContent = String(nextCount);

    const reduced =
      typeof window !== "undefined" &&
      !!window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (nextActive && !reduced && typeof btn.animate === "function") {
      btn.animate(
        [
          { transform: "scale(1)" },
          { transform: "scale(1.12)" },
          { transform: "scale(1)" },
        ],
        { duration: 220, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      );
    }

    this.dispatchEvent(
      new CustomEvent("reaction", {
        bubbles: true,
        detail: {
          reaction: btn.dataset.reaction,
          active: nextActive,
          count: nextCount,
        },
      }),
    );
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-reaction-bar")
) {
  customElements.define("sc-reaction-bar", ScReactionBarElement);
}

export const reactionBarClasses = {
  root: "inline-flex flex-wrap items-center gap-1.5",
  button:
    "inline-flex items-center gap-1 rounded-full border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:bg-accent data-[active]:border-primary/50 data-[active]:bg-primary/10 data-[active]:text-primary",
} as const;
