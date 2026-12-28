/**
 * `<sc-popup>` — Zero-React, zero-Lit native `<dialog>` engagement popup.
 * Supports `trigger="click|delay|scroll|exit"`, `delay` (ms), `scroll` (%),
 * `cap-hours` (localStorage frequency cap), `[data-popup-open]`,
 * `[data-popup-close]`, backdrop click dismissal, and focus restoration.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScPopupElement extends BaseHTMLElement {
  private lastTrigger: HTMLElement | null = null;
  private timer: ReturnType<typeof setTimeout> | null = null;
  private scrollTicking = false;
  private boundDialog: HTMLDialogElement | null = null;

  connectedCallback() {
    const dlg = this.querySelector<HTMLDialogElement>("dialog");
    if (!dlg) return;
    this.boundDialog = dlg;

    this.addEventListener("click", this.handleClick);
    dlg.addEventListener("click", this.handleDialogClick);
    dlg.addEventListener("close", this.handleDialogClose);

    const trigger = this.getAttribute("trigger") ?? "click";
    if (trigger === "delay") {
      const delay = this.getNumAttr("delay", 2000);
      this.timer = setTimeout(() => this.openWithCap(), delay);
    } else if (trigger === "scroll") {
      window.addEventListener("scroll", this.handleScroll, { passive: true });
    } else if (trigger === "exit") {
      document.addEventListener("mouseleave", this.handleMouseLeave);
    }
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.handleClick);
    if (this.boundDialog) {
      this.boundDialog.removeEventListener("click", this.handleDialogClick);
      this.boundDialog.removeEventListener("close", this.handleDialogClose);
      this.boundDialog = null;
    }
    if (this.timer !== null) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    window.removeEventListener("scroll", this.handleScroll);
    document.removeEventListener("mouseleave", this.handleMouseLeave);
  }

  private getNumAttr(name: string, fallback: number): number {
    const val = Number(this.getAttribute(name));
    return Number.isFinite(val) && val >= 0 ? val : fallback;
  }

  private getStorageKey(): string {
    return `sc_pop_${this.getAttribute("popup-id") ?? this.id ?? "pop"}`;
  }

  private canShow(): boolean {
    const capHours = this.getNumAttr("cap-hours", 24);
    if (!capHours) return true;
    try {
      const last = Number(
        window.localStorage.getItem(this.getStorageKey()) ?? "0",
      );
      return !last || Date.now() - last > capHours * 3600 * 1000;
    } catch {
      return true;
    }
  }

  private openWithCap() {
    const dlg = this.boundDialog;
    if (!dlg || dlg.open || !this.canShow()) return;
    if (typeof dlg.showModal === "function") {
      dlg.showModal();
    }
    const capHours = this.getNumAttr("cap-hours", 24);
    if (capHours) {
      try {
        window.localStorage.setItem(this.getStorageKey(), String(Date.now()));
      } catch {
        // Ignore storage restrictions.
      }
    }
  }

  private handleClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const openBtn = target.closest<HTMLElement>("[data-popup-open]");
    if (openBtn && this.contains(openBtn) && this.boundDialog) {
      this.lastTrigger = openBtn;
      if (typeof this.boundDialog.showModal === "function") {
        this.boundDialog.showModal();
      }
      return;
    }
    const closeBtn = target.closest<HTMLElement>("[data-popup-close]");
    if (closeBtn && this.contains(closeBtn) && this.boundDialog) {
      this.boundDialog.close();
    }
  };

  private handleDialogClick = (event: Event) => {
    if (event.target === this.boundDialog) {
      this.boundDialog?.close();
    }
  };

  private handleDialogClose = () => {
    if (this.lastTrigger) {
      this.lastTrigger.focus();
      this.lastTrigger = null;
    }
  };

  private handleScroll = () => {
    if (this.scrollTicking) return;
    this.scrollTicking = true;
    window.requestAnimationFrame(() => {
      this.scrollTicking = false;
      const scrollPct = this.getNumAttr("scroll", 50);
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      if (docH > 0 && (window.scrollY / docH) * 100 >= scrollPct) {
        this.openWithCap();
        window.removeEventListener("scroll", this.handleScroll);
      }
    });
  };

  private handleMouseLeave = (event: MouseEvent) => {
    if (event.clientY <= 4) {
      this.openWithCap();
      document.removeEventListener("mouseleave", this.handleMouseLeave);
    }
  };
}

if (typeof customElements !== "undefined" && !customElements.get("sc-popup")) {
  customElements.define("sc-popup", ScPopupElement);
}

export const popupClasses = {
  root: "block",
  dialog:
    "m-auto w-[min(calc(100vw-2rem),32rem)] rounded-[var(--radius-lg)] border border-border bg-background p-6 text-start text-foreground shadow-xl backdrop:bg-black/50 backdrop:backdrop-blur-xs",
} as const;
