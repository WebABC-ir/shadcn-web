/**
 * `<sc-mini-cart>` — Zero-React Light DOM cart state controller.
 * Manages `[data-cart-item]` rows (`data-price`, `data-qty`), increment/decrement/remove
 * buttons, live `[data-cart-count]` & `[data-cart-subtotal]`, and dispatches `cartchange`.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScMiniCartElement extends BaseHTMLElement {
  connectedCallback() {
    this.sync(false);
    this.addEventListener("click", this.handleClick);
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.handleClick);
  }

  private getCurrency(): string {
    return this.getAttribute("currency") ?? "$";
  }

  private sync(emit = true) {
    const items = Array.from(
      this.querySelectorAll<HTMLElement>("[data-cart-item]"),
    );
    let totalCount = 0;
    let subtotal = 0;

    for (const item of items) {
      const price = Number(item.getAttribute("data-price") ?? "0");
      const qty = Math.max(0, Number(item.getAttribute("data-qty") ?? "1"));
      totalCount += qty;
      subtotal += price * qty;
      const qtyEl = item.querySelector<HTMLElement>("[data-cart-qty]");
      if (qtyEl) qtyEl.textContent = String(qty);
    }

    const currency = this.getCurrency();
    this.querySelectorAll<HTMLElement>("[data-cart-count]").forEach((el) => {
      el.textContent = String(totalCount);
    });
    this.querySelectorAll<HTMLElement>("[data-cart-subtotal]").forEach((el) => {
      el.textContent = `${currency}${subtotal.toFixed(2)}`;
    });

    const empty = this.querySelector<HTMLElement>("[data-cart-empty]");
    if (empty) {
      empty.hidden = items.length > 0;
    }

    if (emit) {
      this.dispatchEvent(
        new CustomEvent("cartchange", {
          bubbles: true,
          detail: { count: totalCount, subtotal },
        }),
      );
    }
  }

  private handleClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const item = target.closest<HTMLElement>("[data-cart-item]");
    if (!item) return;

    const currentQty = Math.max(
      0,
      Number(item.getAttribute("data-qty") ?? "1"),
    );

    if (target.closest("[data-cart-inc]")) {
      item.setAttribute("data-qty", String(currentQty + 1));
      this.sync();
    } else if (target.closest("[data-cart-dec]")) {
      if (currentQty <= 1) {
        item.remove();
      } else {
        item.setAttribute("data-qty", String(currentQty - 1));
      }
      this.sync();
    } else if (target.closest("[data-cart-remove]")) {
      item.remove();
      this.sync();
    }
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-mini-cart")
) {
  customElements.define("sc-mini-cart", ScMiniCartElement);
}

export const miniCartClasses = {
  root: "flex flex-col gap-3 rounded-[var(--radius-lg)] border border-border bg-card p-4 text-start text-card-foreground",
  item: "flex items-center justify-between gap-3 border-b border-border pb-3 last:border-b-0 last:pb-0",
  footer:
    "flex items-center justify-between gap-2 border-t border-border pt-3 text-sm font-semibold",
} as const;
