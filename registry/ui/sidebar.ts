/**
 * `<sc-sidebar>` — Zero-React Light DOM collapsible navigation rail.
 * Toggles `data-collapsed` via `[data-sidebar-toggle]` buttons, persists state
 * when `storage-key` is provided, supports mobile drawer toggle via
 * `[data-sidebar-mobile-open]` / `[data-sidebar-mobile-close]` (`data-mobile-open`
 * + Escape close), and dispatches `collapsechange` / `mobileopenchange`.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScSidebarElement extends BaseHTMLElement {
  connectedCallback() {
    const key = this.getAttribute("storage-key");
    if (key) {
      try {
        if (localStorage.getItem(key) === "collapsed") {
          this.setAttribute("collapsed", "");
        }
      } catch {
        // Ignore storage access errors.
      }
    }
    this.sync();
    this.addEventListener("click", this.handleClick);
    document.addEventListener("keydown", this.handleKeydown);
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.handleClick);
    document.removeEventListener("keydown", this.handleKeydown);
  }

  get collapsed(): boolean {
    return this.hasAttribute("collapsed");
  }

  set collapsed(value: boolean) {
    this.toggleAttribute("collapsed", value);
    this.sync();
  }

  get mobileOpen(): boolean {
    return this.hasAttribute("data-mobile-open");
  }

  set mobileOpen(value: boolean) {
    this.toggleAttribute("data-mobile-open", value);
    this.querySelectorAll<HTMLElement>("[data-sidebar-mobile-open]").forEach(
      (btn) => {
        btn.setAttribute("aria-expanded", String(value));
      },
    );
    this.dispatchEvent(
      new CustomEvent("mobileopenchange", {
        bubbles: true,
        detail: { open: value },
      }),
    );
  }

  private sync() {
    const isCollapsed = this.collapsed;
    this.toggleAttribute("data-collapsed", isCollapsed);
    this.querySelectorAll<HTMLElement>("[data-sidebar-toggle]").forEach(
      (btn) => {
        btn.setAttribute("aria-expanded", String(!isCollapsed));
      },
    );
    const key = this.getAttribute("storage-key");
    if (key) {
      try {
        localStorage.setItem(key, isCollapsed ? "collapsed" : "expanded");
      } catch {
        // Ignore storage errors.
      }
    }
  }

  private handleClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    if (target.closest("[data-sidebar-toggle]")) {
      this.collapsed = !this.collapsed;
      this.dispatchEvent(
        new CustomEvent("collapsechange", {
          bubbles: true,
          detail: { collapsed: this.collapsed },
        }),
      );
      return;
    }

    if (target.closest("[data-sidebar-mobile-open]")) {
      this.mobileOpen = true;
      return;
    }

    if (target.closest("[data-sidebar-mobile-close]")) {
      this.mobileOpen = false;
    }
  };

  private handleKeydown = (event: KeyboardEvent) => {
    if (event.key === "Escape" && this.mobileOpen) {
      this.mobileOpen = false;
    }
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-sidebar")
) {
  customElements.define("sc-sidebar", ScSidebarElement);
}

export const sidebarClasses = {
  root: "flex w-full overflow-hidden rounded-[var(--radius-lg)] border border-border bg-card text-start",
  rail: "flex w-52 shrink-0 flex-col gap-1 border-e border-border bg-muted/30 p-3 transition-[width] duration-200",
  main: "flex min-w-0 flex-1 flex-col gap-2 p-4 text-start",
} as const;
