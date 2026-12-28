/**
 * `<sc-context-menu>` — Zero-React Light DOM right-click & keyboard context menu.
 * Wrap a trigger surface (`[data-context-menu-trigger]`) and menu popup
 * (`[data-context-menu-content]` with `hidden` to prevent FOUC).
 * Supports right-click, `Shift+F10` / `ContextMenu` key, roving Arrow keys,
 * viewport clamping, and Escape / outside-click dismissal.
 */
import { BaseHTMLElement } from "../lib/element";

export class ScContextMenuElement extends BaseHTMLElement {
  private trigger: HTMLElement | null = null;
  private content: HTMLElement | null = null;
  private isOpen = false;

  connectedCallback() {
    this.trigger =
      this.querySelector<HTMLElement>("[data-context-menu-trigger]") ?? this;
    this.content = this.querySelector<HTMLElement>(
      "[data-context-menu-content]",
    );
    if (this.content) {
      if (!this.content.hasAttribute("role")) {
        this.content.setAttribute("role", "menu");
      }
      this.content.hidden = true;
    }
    this.trigger.addEventListener("contextmenu", this.onContextMenu);
    this.trigger.addEventListener("keydown", this.onTriggerKeyDown);
    this.content?.addEventListener("keydown", this.onMenuKeyDown);
    this.content?.addEventListener("click", this.onMenuClick);
  }

  disconnectedCallback() {
    this.close(false);
    this.trigger?.removeEventListener("contextmenu", this.onContextMenu);
    this.trigger?.removeEventListener("keydown", this.onTriggerKeyDown);
    this.content?.removeEventListener("keydown", this.onMenuKeyDown);
    this.content?.removeEventListener("click", this.onMenuClick);
  }

  public openAt(x: number, y: number): void {
    if (!this.content) return;
    this.isOpen = true;
    this.content.hidden = false;
    this.content.style.position = "fixed";
    this.content.style.zIndex = "50";
    this.setAttribute("data-open", "");

    const rect = this.content.getBoundingClientRect();
    const vw = typeof window !== "undefined" ? window.innerWidth : 1024;
    const vh = typeof window !== "undefined" ? window.innerHeight : 768;
    const clampedX = Math.max(8, Math.min(x, vw - rect.width - 8));
    const clampedY = Math.max(8, Math.min(y, vh - rect.height - 8));

    this.content.style.insetInlineStart = `${clampedX}px`;
    this.content.style.insetBlockStart = `${clampedY}px`;

    document.addEventListener("pointerdown", this.onOutsidePointer, true);
    document.addEventListener("keydown", this.onDocumentKeyDown);

    const items = this.getItems();
    items[0]?.focus();
    this.dispatchEvent(new CustomEvent("sc:open", { bubbles: true }));
  }

  public close(restoreFocus = true): void {
    if (!this.isOpen || !this.content) return;
    this.isOpen = false;
    this.content.hidden = true;
    this.removeAttribute("data-open");
    document.removeEventListener("pointerdown", this.onOutsidePointer, true);
    document.removeEventListener("keydown", this.onDocumentKeyDown);
    if (restoreFocus && this.trigger) this.trigger.focus();
    this.dispatchEvent(new CustomEvent("sc:close", { bubbles: true }));
  }

  private getItems(): HTMLElement[] {
    if (!this.content) return [];
    return Array.from(
      this.content.querySelectorAll<HTMLElement>(
        '[role="menuitem"]:not([disabled]):not([aria-disabled="true"]), button:not([disabled]), a[href]',
      ),
    );
  }

  private onContextMenu = (event: MouseEvent) => {
    event.preventDefault();
    this.openAt(event.clientX, event.clientY);
  };

  private onTriggerKeyDown = (event: KeyboardEvent) => {
    if (
      event.key === "ContextMenu" ||
      (event.shiftKey && event.key === "F10")
    ) {
      event.preventDefault();
      const rect = this.trigger?.getBoundingClientRect();
      this.openAt(rect ? rect.left + 12 : 16, rect ? rect.bottom + 4 : 16);
    }
  };

  private onMenuKeyDown = (event: KeyboardEvent) => {
    const items = this.getItems();
    if (items.length === 0) return;
    const idx = items.indexOf(document.activeElement as HTMLElement);

    if (event.key === "ArrowDown") {
      event.preventDefault();
      items[(idx + 1) % items.length]?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      items[(idx - 1 + items.length) % items.length]?.focus();
    } else if (event.key === "Home") {
      event.preventDefault();
      items[0]?.focus();
    } else if (event.key === "End") {
      event.preventDefault();
      items[items.length - 1]?.focus();
    } else if (event.key === "Tab") {
      this.close(false);
    }
  };

  private onMenuClick = (event: MouseEvent) => {
    const item = (event.target as HTMLElement | null)?.closest(
      '[role="menuitem"], button, a[href]',
    );
    if (item && !item.hasAttribute("data-keep-open")) {
      this.close(true);
    }
  };

  private onOutsidePointer = (event: PointerEvent) => {
    if (!this.content?.contains(event.target as Node)) {
      this.close(false);
    }
  };

  private onDocumentKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault();
      this.close(true);
    }
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-context-menu")
) {
  customElements.define("sc-context-menu", ScContextMenuElement);
}

export const contextMenuClasses = {
  content:
    "min-w-44 overflow-hidden rounded-[var(--radius-md)] border border-border bg-popover p-1 text-start text-popover-foreground shadow-md outline-none",
  item: "relative flex w-full cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-start text-sm outline-none hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:text-accent-foreground disabled:pointer-events-none disabled:opacity-50",
  separator: "-mx-1 my-1 h-px bg-border",
  label: "px-2 py-1.5 text-start text-xs font-semibold text-muted-foreground",
  shortcut: "ms-auto text-xs tracking-widest text-muted-foreground",
} as const;
