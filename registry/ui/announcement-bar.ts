/**
 * `<sc-announcement-bar>` — Zero-React, dismissible Light DOM announcement banner
 * with optional `storage-key` persistence.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScAnnouncementBarElement extends BaseHTMLElement {
  connectedCallback() {
    const key = this.getAttribute("storage-key");
    if (key) {
      try {
        if (localStorage.getItem(key) === "dismissed") {
          this.hidden = true;
          this.setAttribute("data-dismissed", "");
        }
      } catch {
        // Storage may be unavailable in restricted contexts.
      }
    }
    this.addEventListener("click", this.handleClick);
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.handleClick);
  }

  dismiss() {
    this.hidden = true;
    this.setAttribute("data-dismissed", "");
    const key = this.getAttribute("storage-key");
    if (key) {
      try {
        localStorage.setItem(key, "dismissed");
      } catch {
        // Ignore storage write errors.
      }
    }
    this.dispatchEvent(new CustomEvent("dismiss", { bubbles: true }));
  }

  private handleClick = (event: Event) => {
    const target = event.target;
    if (target instanceof Element && target.closest("[data-dismiss]")) {
      this.dismiss();
    }
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-announcement-bar")
) {
  customElements.define("sc-announcement-bar", ScAnnouncementBarElement);
}

export const announcementBarClasses = {
  root: "flex w-full items-center justify-between gap-3 rounded-[var(--radius-md)] border border-border bg-primary px-4 py-2.5 text-start text-xs font-medium text-primary-foreground",
  dismiss:
    "inline-flex size-6 shrink-0 items-center justify-center rounded-[var(--radius-sm)] text-primary-foreground/80 transition-colors hover:bg-primary-foreground/15 hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
} as const;
