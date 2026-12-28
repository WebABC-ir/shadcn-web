/**
 * `<sc-mega-menu>` — Zero-React Light DOM accessible mega-menu panel controller.
 * Works both as a `<sc-mega-menu>` custom element wrapping a trigger + panel AND via
 * document delegation for `.bc-menu-item--mega` nav items (WordPress `wp_nav_menu`).
 * Supports hover intent (150ms leave delay, touch-safe), click toggle, outside-click
 * dismissal, RTL-aware ArrowLeft/ArrowRight top-bar nav, ArrowDown/Up panel focus,
 * Escape close with focus restoration, and focusout auto-close.
 */
import { BaseHTMLElement } from "../lib/element";
const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const ITEM_SELECTOR = "sc-mega-menu, .bc-menu-item--mega";
const TRIGGER_SELECTOR = "[data-mega-trigger], [data-bc-mega-trigger]";
const PANEL_SELECTOR = "[data-mega-panel], [data-bc-mega-panel]";

const hoverTimers = new WeakMap<Element, ReturnType<typeof setTimeout>>();
let megaMenuBound = false;

function getPanel(item: Element | null): HTMLElement | null {
  return item ? item.querySelector<HTMLElement>(PANEL_SELECTOR) : null;
}

function getTrigger(item: Element | null): HTMLElement | null {
  return item ? item.querySelector<HTMLElement>(TRIGGER_SELECTOR) : null;
}

function getFocusable(container: HTMLElement | null): HTMLElement[] {
  if (!container) return [];
  return Array.from(
    container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
  ).filter((el) => el.offsetParent !== null || el.getClientRects().length > 0);
}

function clearTimer(item: Element) {
  const timer = hoverTimers.get(item);
  if (timer !== undefined) {
    clearTimeout(timer);
    hoverTimers.delete(item);
  }
}

function closeItem(item: Element | null, returnFocus = false) {
  if (!item) return;
  const trigger = getTrigger(item);
  const panel = getPanel(item);
  trigger?.setAttribute("aria-expanded", "false");
  if (panel) {
    panel.hidden = true;
    panel.setAttribute("data-state", "closed");
  }
  item.classList.remove("is-open");
  item.setAttribute("data-state", "closed");
  if (returnFocus) {
    trigger?.focus();
  }
}

function closeAll(except: Element | null = null) {
  for (const item of document.querySelectorAll(
    "sc-mega-menu.is-open, .bc-menu-item--mega.is-open",
  )) {
    if (item !== except) {
      closeItem(item, false);
    }
  }
}

function openItem(item: Element | null) {
  if (!item) return;
  closeAll(item);
  const trigger = getTrigger(item);
  const panel = getPanel(item);
  trigger?.setAttribute("aria-expanded", "true");
  if (panel) {
    panel.hidden = false;
    panel.setAttribute("data-state", "open");
  }
  item.classList.add("is-open");
  item.setAttribute("data-state", "open");
}

function bindMegaMenuDelegation() {
  if (megaMenuBound || typeof document === "undefined") return;
  megaMenuBound = true;

  document.addEventListener(
    "pointerenter",
    (event) => {
      if (!(event instanceof PointerEvent) || event.pointerType === "touch") {
        return;
      }
      const item =
        event.target instanceof Element
          ? event.target.closest(ITEM_SELECTOR)
          : null;
      if (!item) return;
      clearTimer(item);
      openItem(item);
    },
    true,
  );

  document.addEventListener(
    "pointerleave",
    (event) => {
      if (!(event instanceof PointerEvent) || event.pointerType === "touch") {
        return;
      }
      const item =
        event.target instanceof Element
          ? event.target.closest(ITEM_SELECTOR)
          : null;
      if (!item) return;
      if (
        event.relatedTarget instanceof Node &&
        item.contains(event.relatedTarget)
      ) {
        return;
      }
      clearTimer(item);
      const timer = setTimeout(() => closeItem(item, false), 150);
      hoverTimers.set(item, timer);
    },
    true,
  );

  document.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    const trigger = target.closest<HTMLElement>(TRIGGER_SELECTOR);
    if (trigger) {
      const item = trigger.closest(ITEM_SELECTOR);
      if (!item) return;
      const isOpen = item.classList.contains("is-open");
      const href = trigger.getAttribute("href") ?? "";
      const isHash = href === "" || href === "#";
      const isTouch =
        typeof window !== "undefined" &&
        typeof window.matchMedia === "function" &&
        window.matchMedia("(hover: none)").matches;

      if (isHash || isTouch) {
        event.preventDefault();
        if (isOpen) {
          closeItem(item, false);
        } else {
          openItem(item);
        }
      } else if (!isOpen) {
        event.preventDefault();
        openItem(item);
      }
      return;
    }

    if (!target.closest(ITEM_SELECTOR)) {
      closeAll(null);
    }
  });

  document.addEventListener("keydown", (event) => {
    const active =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    if (!active) return;

    if (event.key === "Escape") {
      const openEl =
        active.closest("sc-mega-menu.is-open, .bc-menu-item--mega.is-open") ??
        document.querySelector(
          "sc-mega-menu.is-open, .bc-menu-item--mega.is-open",
        );
      if (openEl) {
        event.preventDefault();
        closeItem(openEl, true);
      }
      return;
    }

    const trigger = active.closest<HTMLElement>(TRIGGER_SELECTOR);
    if (trigger) {
      const item = trigger.closest(ITEM_SELECTOR);
      const navList = trigger.closest(".bc-nav-list, ul");
      const topTriggers = navList
        ? Array.from(navList.querySelectorAll<HTMLElement>(":scope > li > a"))
        : [];
      const currentIdx = topTriggers.indexOf(trigger);
      const isRtl = document.documentElement.dir === "rtl";

      if (event.key === "ArrowDown") {
        event.preventDefault();
        openItem(item);
        const focusables = getFocusable(getPanel(item));
        focusables[0]?.focus();
        return;
      }

      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        if (topTriggers.length > 1 && currentIdx !== -1) {
          event.preventDefault();
          const forward = isRtl
            ? event.key === "ArrowLeft"
            : event.key === "ArrowRight";
          const nextIdx = forward
            ? (currentIdx + 1) % topTriggers.length
            : (currentIdx - 1 + topTriggers.length) % topTriggers.length;
          closeAll(null);
          topTriggers[nextIdx]?.focus();
        }
        return;
      }
    }

    const panel = active.closest<HTMLElement>(PANEL_SELECTOR);
    if (panel) {
      const item = panel.closest(ITEM_SELECTOR);
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        const focusables = getFocusable(panel);
        const idx = focusables.indexOf(active);
        if (focusables.length > 0 && idx !== -1) {
          event.preventDefault();
          if (event.key === "ArrowUp" && idx === 0) {
            getTrigger(item)?.focus();
          } else {
            const nextIdx =
              event.key === "ArrowDown"
                ? (idx + 1) % focusables.length
                : (idx - 1 + focusables.length) % focusables.length;
            focusables[nextIdx]?.focus();
          }
        }
      }
    }
  });

  document.addEventListener("focusout", (event) => {
    const item =
      event.target instanceof Element
        ? event.target.closest(
            "sc-mega-menu.is-open, .bc-menu-item--mega.is-open",
          )
        : null;
    if (!item || typeof window === "undefined") return;
    window.requestAnimationFrame(() => {
      if (!item.contains(document.activeElement)) {
        closeItem(item, false);
      }
    });
  });
}

export class ScMegaMenuElement extends BaseHTMLElement {
  connectedCallback() {
    bindMegaMenuDelegation();
  }

  open() {
    openItem(this);
  }

  close(returnFocus = false) {
    closeItem(this, returnFocus);
  }
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-mega-menu")
) {
  customElements.define("sc-mega-menu", ScMegaMenuElement);
}

bindMegaMenuDelegation();

export const megaMenuClasses = {
  root: "relative inline-block text-start",
  panel:
    "absolute inset-s-0 top-full z-50 min-w-[min(42rem,92vw)] rounded-[var(--radius-lg)] border border-border bg-popover p-5 text-popover-foreground shadow-[var(--popover-shadow)]",
  grid: "grid gap-5",
} as const;
