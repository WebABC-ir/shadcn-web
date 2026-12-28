/**
 * `<sc-code-tabs>` — Zero-React Light DOM synced package-manager / language code tabs.
 * Manages `role="tablist"` / `role="tab"` / `role="tabpanel"`, RTL-aware arrow keys,
 * cross-instance `sync-key` synchronization, and dispatches `codetabchange`.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScCodeTabsElement extends BaseHTMLElement {
  private static syncEventName = "sc-code-tabs-sync";

  connectedCallback() {
    const list = this.querySelector<HTMLElement>("[data-code-tablist]");
    if (list && !list.hasAttribute("role")) {
      list.setAttribute("role", "tablist");
    }

    const tabs = this.getTabs();
    const syncKey = this.getAttribute("sync-key");
    let initial = this.getAttribute("value") ?? "";

    if (syncKey && typeof localStorage !== "undefined") {
      try {
        const stored = localStorage.getItem(`sc-code-tabs:${syncKey}`);
        if (
          stored &&
          tabs.some((t) => t.getAttribute("data-code-tab") === stored)
        ) {
          initial = stored;
        }
      } catch {
        // ignore storage errors
      }
    }

    if (!initial) {
      initial = tabs[0]?.getAttribute("data-code-tab") ?? "";
    }

    if (initial) {
      this.select(initial, false);
    }

    this.addEventListener("click", this.handleClick);
    this.addEventListener("keydown", this.handleKeyDown);
    if (syncKey) {
      window.addEventListener(ScCodeTabsElement.syncEventName, this.handleSync);
    }
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.handleClick);
    this.removeEventListener("keydown", this.handleKeyDown);
    window.removeEventListener(
      ScCodeTabsElement.syncEventName,
      this.handleSync,
    );
  }

  private getTabs(): HTMLButtonElement[] {
    return Array.from(
      this.querySelectorAll<HTMLButtonElement>("[data-code-tab]"),
    );
  }

  private getPanels(): HTMLElement[] {
    return Array.from(this.querySelectorAll<HTMLElement>("[data-code-panel]"));
  }

  select(value: string, emit = true) {
    const tabs = this.getTabs();
    const panels = this.getPanels();

    for (const tab of tabs) {
      const active = tab.getAttribute("data-code-tab") === value;
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      tab.toggleAttribute("data-active", active);
    }

    for (const panel of panels) {
      const active = panel.getAttribute("data-code-panel") === value;
      panel.setAttribute("role", "tabpanel");
      panel.hidden = !active;
    }

    this.setAttribute("value", value);

    if (emit) {
      const syncKey = this.getAttribute("sync-key");
      if (syncKey) {
        try {
          localStorage.setItem(`sc-code-tabs:${syncKey}`, value);
        } catch {
          // ignore storage errors
        }
        window.dispatchEvent(
          new CustomEvent(ScCodeTabsElement.syncEventName, {
            detail: { syncKey, value, source: this },
          }),
        );
      }

      this.dispatchEvent(
        new CustomEvent("codetabchange", {
          bubbles: true,
          detail: { value },
        }),
      );
    }
  }

  private handleSync = (event: Event) => {
    const detail = (
      event as CustomEvent<{
        syncKey?: string;
        value?: string;
        source?: HTMLElement;
      }>
    ).detail;
    if (
      !detail ||
      detail.source === this ||
      detail.syncKey !== this.getAttribute("sync-key") ||
      !detail.value
    ) {
      return;
    }
    if (
      this.getTabs().some(
        (tab) => tab.getAttribute("data-code-tab") === detail.value,
      )
    ) {
      this.select(detail.value, false);
    }
  };

  private handleClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const tab = target.closest<HTMLButtonElement>("[data-code-tab]");
    const val = tab?.getAttribute("data-code-tab");
    if (val) this.select(val);
  };

  private handleKeyDown = (event: KeyboardEvent) => {
    const tabs = this.getTabs();
    if (tabs.length === 0) return;
    const target = event.target;
    if (!(target instanceof Element) || !target.closest("[data-code-tab]")) {
      return;
    }
    const current = tabs.findIndex(
      (t) => t.getAttribute("aria-selected") === "true",
    );
    const isRtl = getComputedStyle(this).direction === "rtl";

    let delta: number;
    if (event.key === "ArrowRight") {
      delta = isRtl ? -1 : 1;
    } else if (event.key === "ArrowLeft") {
      delta = isRtl ? 1 : -1;
    } else {
      return;
    }

    event.preventDefault();
    const nextIdx = (Math.max(0, current) + delta + tabs.length) % tabs.length;
    const nextTab = tabs[nextIdx];
    const nextVal = nextTab?.getAttribute("data-code-tab");
    if (nextVal) {
      this.select(nextVal);
      nextTab.focus();
    }
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-code-tabs")
) {
  customElements.define("sc-code-tabs", ScCodeTabsElement);
}

export const codeTabsClasses = {
  root: "overflow-hidden rounded-[var(--radius-lg)] border border-border bg-card text-start text-card-foreground",
  header: "flex items-center gap-1 border-b border-border bg-muted px-2 py-1.5",
  tab: "inline-flex h-7 items-center justify-center rounded-[var(--radius-sm)] px-2.5 font-mono text-xs font-medium text-muted-foreground transition-colors hover:text-foreground data-[active]:bg-background data-[active]:text-foreground data-[active]:shadow-[var(--surface-shadow)]",
  panel: "overflow-x-auto p-3 font-mono text-xs",
} as const;
