/**
 * `<sc-theme-toggle>` — Zero-React, zero-Lit Light DOM light/dark color-scheme switcher.
 * Toggles `.dark` on `document.documentElement`, persists preference to `localStorage`,
 * syncs `<meta data-shadcn-theme-color data-light="..." data-dark="...">`, updates
 * `[data-theme-icon="sun|moon"]`, and synchronizes multiple toggles on the page.
 */
import { BaseHTMLElement } from "../lib/element";
const SYNC_EVENT = "shadcn:theme-sync";

export class ScThemeToggleElement extends BaseHTMLElement {
  connectedCallback() {
    this.sync();
    this.addEventListener("click", this.handleClick);
    window.addEventListener(SYNC_EVENT, this.handleExternalSync);
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.handleClick);
    window.removeEventListener(SYNC_EVENT, this.handleExternalSync);
  }

  private getStorageKey(): string {
    return this.getAttribute("storage-key") || "shadcn-theme";
  }

  private isDark(): boolean {
    return document.documentElement.classList.contains("dark");
  }

  private syncThemeColor(dark: boolean) {
    const meta = document.querySelector<HTMLMetaElement>(
      "meta[data-shadcn-theme-color]",
    );
    if (!meta) return;
    const val = dark
      ? meta.getAttribute("data-dark")
      : meta.getAttribute("data-light");
    if (val) meta.setAttribute("content", val);
  }

  private sync() {
    const dark = this.isDark();
    this.toggleAttribute("data-dark", dark);
    this.syncThemeColor(dark);
    const btn = this.querySelector<HTMLButtonElement>("button");
    if (btn) {
      btn.setAttribute("aria-pressed", dark ? "true" : "false");
    }
    const sun = this.querySelector<HTMLElement>('[data-theme-icon="sun"]');
    const moon = this.querySelector<HTMLElement>('[data-theme-icon="moon"]');
    if (sun) sun.style.display = dark ? "inline-flex" : "none";
    if (moon) moon.style.display = dark ? "none" : "inline-flex";
  }

  private handleExternalSync = () => {
    this.sync();
  };

  private handleClick = (event: Event) => {
    const btn = this.querySelector("button");
    if (btn && event.target instanceof Node && !btn.contains(event.target)) {
      return;
    }
    const nextDark = !this.isDark();
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem(this.getStorageKey(), nextDark ? "dark" : "light");
    } catch {
      // Storage may be unavailable in restricted contexts.
    }
    window.dispatchEvent(
      new CustomEvent(SYNC_EVENT, {
        detail: { theme: nextDark ? "dark" : "light", dark: nextDark },
      }),
    );
    this.dispatchEvent(
      new CustomEvent("themechange", {
        bubbles: true,
        detail: { theme: nextDark ? "dark" : "light", dark: nextDark },
      }),
    );
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-theme-toggle")
) {
  customElements.define("sc-theme-toggle", ScThemeToggleElement);
}

export const themeToggleClasses = {
  root: "inline-flex items-center",
  button:
    "inline-flex size-[var(--control-height-sm)] items-center justify-center rounded-[var(--radius-control)] border border-transparent bg-transparent text-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
} as const;
