/**
 * `<sc-animated-pagination>` — Zero-React Light DOM numbered pagination with a sliding active pill.
 * Uses pure logical inline-start coordinates so the pill slides cleanly in both LTR and RTL.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScAnimatedPaginationElement extends BaseHTMLElement {
  static observedAttributes = ["page"];

  connectedCallback() {
    this.addEventListener("click", this.handleClick);
    this.sync(false);
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.handleClick);
  }

  attributeChangedCallback() {
    if (this.isConnected) {
      this.sync(false);
    }
  }

  get page(): number {
    const parsed = Number(this.getAttribute("page") ?? "1");
    return Number.isFinite(parsed) && parsed >= 1 ? Math.floor(parsed) : 1;
  }

  set page(next: number) {
    const buttons = this.pageButtons;
    const max = buttons.length > 0 ? buttons.length : 1;
    const clamped = Math.max(1, Math.min(max, Math.floor(next)));
    this.setAttribute("page", String(clamped));
    this.sync(true);
  }

  get pageButtons(): HTMLButtonElement[] {
    return Array.from(
      this.querySelectorAll<HTMLButtonElement>("[data-page-btn]"),
    );
  }

  private sync(emit: boolean) {
    const buttons = this.pageButtons;
    const total = buttons.length;
    if (total === 0) return;

    const current = Math.max(1, Math.min(total, this.page));
    let activeBtn: HTMLButtonElement | null = null;

    buttons.forEach((btn) => {
      const num = Number(btn.getAttribute("data-page-btn"));
      if (num === current) {
        btn.setAttribute("data-active", "");
        btn.setAttribute("aria-current", "page");
        activeBtn = btn;
      } else {
        btn.removeAttribute("data-active");
        btn.removeAttribute("aria-current");
      }
    });

    const prevBtn = this.querySelector<HTMLButtonElement>("[data-page-prev]");
    const nextBtn = this.querySelector<HTMLButtonElement>("[data-page-next]");
    if (prevBtn) prevBtn.disabled = current <= 1;
    if (nextBtn) nextBtn.disabled = current >= total;

    const list = this.querySelector<HTMLElement>("[data-page-list]");
    const indicator = this.querySelector<HTMLElement>("[data-page-indicator]");
    if (list && indicator && activeBtn) {
      const btn = activeBtn as HTMLButtonElement;
      const isRtl = getComputedStyle(list).direction === "rtl";
      const inlineStart = isRtl
        ? list.clientWidth - (btn.offsetLeft + btn.offsetWidth)
        : btn.offsetLeft;
      list.style.setProperty(
        "--sc-pill-start",
        `${Math.max(0, inlineStart)}px`,
      );
      list.style.setProperty("--sc-pill-width", `${btn.offsetWidth}px`);
    }

    if (emit) {
      this.dispatchEvent(
        new CustomEvent("pagechange", {
          bubbles: true,
          detail: { page: current, total },
        }),
      );
    }
  }

  private handleClick = (event: Event) => {
    const target = event.target as HTMLElement | null;
    if (!target) return;

    if (target.closest("[data-page-prev]")) {
      this.page = this.page - 1;
      return;
    }
    if (target.closest("[data-page-next]")) {
      this.page = this.page + 1;
      return;
    }
    const pageBtn = target.closest<HTMLButtonElement>("[data-page-btn]");
    if (pageBtn) {
      const num = Number(pageBtn.getAttribute("data-page-btn"));
      if (Number.isFinite(num)) {
        this.page = num;
      }
    }
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-animated-pagination")
) {
  customElements.define("sc-animated-pagination", ScAnimatedPaginationElement);
}

export const animatedPaginationClasses = {
  root: "inline-flex items-center gap-1.5",
  list: "relative inline-flex items-center gap-1 rounded-md border border-border bg-muted p-1",
} as const;
