import "@ui-sdk/web/segmented-control";
import { BaseHTMLElement } from "../lib/element";

export { createSegmentedControlController } from "@ui-sdk/web/segmented-control";

/**
 * `<sc-segmented-control>` — Zero-React Light DOM segmented control with
 * FLIP sliding thumb (RTL-safe) and keyboard arrow navigation.
 * Also registers `@ui-sdk/web/segmented-control` (`<ui-segmented-control>`).
 */
export class ScSegmentedControlElement extends BaseHTMLElement {
  private indicator: HTMLSpanElement | null = null;
  private ro: ResizeObserver | null = null;

  connectedCallback() {
    if (!this.hasAttribute("role")) this.setAttribute("role", "radiogroup");
    this.style.position = this.style.position || "relative";
    if (!this.indicator) {
      this.indicator = document.createElement("span");
      this.indicator.className = "sc-segmented-thumb";
      this.indicator.setAttribute("aria-hidden", "true");
      this.prepend(this.indicator);
    }
    this.addEventListener("click", this.onClick);
    this.addEventListener("keydown", this.onKeyDown);
    if (typeof ResizeObserver !== "undefined") {
      this.ro = new ResizeObserver(() => this.syncIndicator());
      this.ro.observe(this);
    }
    this.syncIndicator();
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.onClick);
    this.removeEventListener("keydown", this.onKeyDown);
    this.ro?.disconnect();
    this.ro = null;
  }

  private get items(): HTMLElement[] {
    return Array.from(
      this.querySelectorAll<HTMLElement>(
        ':scope > [role="radio"], :scope > button, :scope > [data-value]',
      ),
    );
  }

  public get value(): string {
    const active = this.items.find(
      (el) =>
        el.getAttribute("aria-checked") === "true" ||
        el.hasAttribute("data-selected"),
    );
    return active?.dataset.value ?? active?.textContent?.trim() ?? "";
  }

  public set value(next: string) {
    const target = this.items.find(
      (el) => (el.dataset.value ?? el.textContent?.trim()) === next,
    );
    if (target) this.select(target, false);
  }

  private select(el: HTMLElement, emit = true) {
    for (const item of this.items) {
      const active = item === el;
      item.setAttribute("aria-checked", active ? "true" : "false");
      item.toggleAttribute("data-selected", active);
      item.tabIndex = active ? 0 : -1;
    }
    this.syncIndicator();
    if (emit) {
      this.dispatchEvent(
        new CustomEvent("sc:change", {
          bubbles: true,
          detail: { value: el.dataset.value ?? el.textContent?.trim() ?? "" },
        }),
      );
    }
  }

  private syncIndicator() {
    if (!this.indicator) return;
    const active =
      this.items.find(
        (el) =>
          el.getAttribute("aria-checked") === "true" ||
          el.hasAttribute("data-selected"),
      ) ?? this.items[0];
    if (!active) {
      this.indicator.style.opacity = "0";
      return;
    }
    const rootRect = this.getBoundingClientRect();
    const rect = active.getBoundingClientRect();
    const isRtl = getComputedStyle(this).direction === "rtl";
    const x = isRtl ? rect.right - rootRect.right : rect.left - rootRect.left;
    this.style.setProperty("--sc-seg-x", `${Math.round(x)}px`);
    this.style.setProperty("--sc-seg-w", `${Math.round(rect.width)}px`);
    this.indicator.style.opacity = "1";
    this.indicator.style.transform = `translate3d(${Math.round(x)}px, 0, 0)`;
    this.indicator.style.inlineSize = `${Math.round(rect.width)}px`;
  }

  private onClick = (e: MouseEvent) => {
    const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
      ':scope > [role="radio"], :scope > button, :scope > [data-value]',
    );
    if (target && target.parentElement === this) this.select(target, true);
  };

  private onKeyDown = (e: KeyboardEvent) => {
    const list = this.items;
    if (!list.length) return;
    const idx = list.indexOf(document.activeElement as HTMLElement);
    if (idx < 0) return;
    const isRtl = getComputedStyle(this).direction === "rtl";
    let nextIdx: number;
    if (e.key === "ArrowRight")
      nextIdx = (idx + (isRtl ? -1 : 1) + list.length) % list.length;
    else if (e.key === "ArrowLeft")
      nextIdx = (idx + (isRtl ? 1 : -1) + list.length) % list.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = list.length - 1;
    else return;
    e.preventDefault();
    list[nextIdx].focus();
    this.select(list[nextIdx], true);
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-segmented-control")
) {
  customElements.define("sc-segmented-control", ScSegmentedControlElement);
}

export const segmentedControlClasses = {
  root: "relative inline-flex items-center rounded-lg bg-muted p-1 text-muted-foreground",
  thumb:
    "sc-segmented-thumb pointer-events-none absolute inset-y-1 start-0 rounded-md bg-background shadow-xs transition-[transform,inline-size] duration-200 ease-out motion-reduce:transition-none",
  indicator:
    "sc-segmented-thumb pointer-events-none absolute inset-y-1 start-0 w-[var(--segmented-control-indicator-width,var(--sc-seg-w))] rounded-md bg-background shadow-xs transition-[transform,inline-size] duration-200 ease-out motion-reduce:transition-none",
  item: "relative z-10 inline-flex items-center justify-center rounded-md px-3 py-1.5 text-sm font-medium transition-colors data-[selected]:text-foreground",
} as const;
