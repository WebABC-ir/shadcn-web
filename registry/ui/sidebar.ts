/**
 * `<sc-sidebar>` — Zero-React Light DOM collapsible navigation rail.
 * Toggles `data-collapsed` via `[data-sidebar-toggle]` buttons, persists state
 * when `storage-key` is provided, and dispatches `collapsechange`.
 */
export class ScSidebarElement extends HTMLElement {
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
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.handleClick);
  }

  get collapsed(): boolean {
    return this.hasAttribute("collapsed");
  }

  set collapsed(value: boolean) {
    this.toggleAttribute("collapsed", value);
    this.sync();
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
    if (
      !(target instanceof Element) ||
      !target.closest("[data-sidebar-toggle]")
    ) {
      return;
    }
    this.collapsed = !this.collapsed;
    this.dispatchEvent(
      new CustomEvent("collapsechange", {
        bubbles: true,
        detail: { collapsed: this.collapsed },
      }),
    );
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
