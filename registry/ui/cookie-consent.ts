/**
 * `<sc-cookie-consent>` — Zero-React Light DOM privacy & cookie consent banner.
 * Persists granular consent categories (`necessary`, `analytics`, `marketing`)
 * in `localStorage` under `storage-key` (default `sc_cookie_consent`) and
 * dispatches `sc-consent-save` with the saved preference map.
 */
import { BaseHTMLElement } from "../lib/element";

export type ScConsentPreferences = Record<string, boolean>;

export class ScCookieConsentElement extends BaseHTMLElement {
  connectedCallback() {
    this.classList.add("sc-cookie-consent");
    if (!this.hasAttribute("role")) this.setAttribute("role", "dialog");
    if (!this.hasAttribute("aria-label")) {
      this.setAttribute("aria-label", "Cookie preferences");
    }
    this.addEventListener("click", this.onClick);
    if (this.readStored() && !this.hasAttribute("force-open")) {
      this.hidden = true;
    }
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.onClick);
  }

  public get storageKey(): string {
    return this.getAttribute("storage-key") || "sc_cookie_consent";
  }

  public readStored(): ScConsentPreferences | null {
    try {
      const raw = window.localStorage.getItem(this.storageKey);
      return raw ? (JSON.parse(raw) as ScConsentPreferences) : null;
    } catch {
      return null;
    }
  }

  public savePreferences(prefs: ScConsentPreferences): void {
    try {
      window.localStorage.setItem(this.storageKey, JSON.stringify(prefs));
    } catch {
      // Ignore storage quota / privacy mode errors.
    }
    this.hidden = true;
    this.dispatchEvent(
      new CustomEvent("sc-consent-save", {
        bubbles: true,
        detail: { preferences: prefs },
      }),
    );
  }

  private collectToggles(override?: boolean): ScConsentPreferences {
    const prefs: ScConsentPreferences = { necessary: true };
    this.querySelectorAll<HTMLInputElement>("[data-consent-category]").forEach(
      (input) => {
        const key = input.getAttribute("data-consent-category");
        if (!key || key === "necessary") return;
        prefs[key] = override !== undefined ? override : input.checked;
      },
    );
    return prefs;
  }

  private onClick = (event: MouseEvent) => {
    const target = event.target as HTMLElement | null;
    if (target?.closest("[data-consent-accept]")) {
      this.savePreferences(this.collectToggles(true));
      return;
    }
    if (target?.closest("[data-consent-reject]")) {
      this.savePreferences(this.collectToggles(false));
      return;
    }
    if (target?.closest("[data-consent-save]")) {
      this.savePreferences(this.collectToggles());
    }
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-cookie-consent")
) {
  customElements.define("sc-cookie-consent", ScCookieConsentElement);
}

export const cookieConsentPresets = {
  root: "fixed inset-x-4 bottom-4 z-50 mx-auto max-w-2xl rounded-[var(--radius-lg)] border border-border bg-card p-4 text-start text-sm text-card-foreground shadow-lg",
  actions: "mt-3 flex flex-wrap items-center justify-end gap-2",
  categories: "mt-3 grid gap-2 border-t border-border pt-3 text-xs",
} as const;
