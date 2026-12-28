/**
 * `<sc-checkbox-group>` — Zero-React Light DOM multi-checkbox group with
 * Base UI-parity parent "select all" indeterminate sync and value management.
 * Mark the optional master checkbox with `data-select-all`.
 */
import { BaseHTMLElement } from "../lib/element";

export class ScCheckboxGroupElement extends BaseHTMLElement {
  static observedAttributes = ["disabled"];

  connectedCallback() {
    if (!this.hasAttribute("role")) this.setAttribute("role", "group");
    this.addEventListener("change", this.onChange);
    this.syncDisabled();
    this.syncSelectAll();
  }

  disconnectedCallback() {
    this.removeEventListener("change", this.onChange);
  }

  attributeChangedCallback() {
    this.syncDisabled();
  }

  public get values(): string[] {
    return this.getItemCheckboxes()
      .filter((cb) => cb.checked)
      .map((cb) => cb.value || cb.name || "");
  }

  public setValues(next: string[]): void {
    const set = new Set(next);
    for (const cb of this.getItemCheckboxes()) {
      cb.checked = set.has(cb.value);
    }
    this.syncSelectAll();
    this.emitChange();
  }

  private getSelectAllCheckbox(): HTMLInputElement | null {
    return this.querySelector<HTMLInputElement>(
      'input[type="checkbox"][data-select-all]',
    );
  }

  private getItemCheckboxes(): HTMLInputElement[] {
    return Array.from(
      this.querySelectorAll<HTMLInputElement>(
        'input[type="checkbox"]:not([data-select-all])',
      ),
    );
  }

  private syncDisabled(): void {
    const disabled = this.hasAttribute("disabled");
    for (const cb of this.querySelectorAll<HTMLInputElement>(
      'input[type="checkbox"]',
    )) {
      if (disabled) cb.setAttribute("disabled", "");
      else cb.removeAttribute("disabled");
    }
  }

  private syncSelectAll(): void {
    const master = this.getSelectAllCheckbox();
    const items = this.getItemCheckboxes();
    if (!master || items.length === 0) return;

    const checkedCount = items.filter((cb) => cb.checked).length;
    master.checked = checkedCount === items.length;
    master.indeterminate = checkedCount > 0 && checkedCount < items.length;
    this.setAttribute("data-selected-count", String(checkedCount));
  }

  private onChange = (event: Event) => {
    const target = event.target as HTMLInputElement | null;
    if (!target || target.type !== "checkbox") return;

    if (target.hasAttribute("data-select-all")) {
      const checked = target.checked;
      for (const cb of this.getItemCheckboxes()) {
        if (!cb.disabled) cb.checked = checked;
      }
      target.indeterminate = false;
      this.setAttribute("data-selected-count", String(this.values.length));
    } else {
      this.syncSelectAll();
    }
    this.emitChange();
  };

  private emitChange(): void {
    this.dispatchEvent(
      new CustomEvent("sc:change", {
        bubbles: true,
        detail: { values: this.values },
      }),
    );
  }
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-checkbox-group")
) {
  customElements.define("sc-checkbox-group", ScCheckboxGroupElement);
}

export const checkboxGroupClasses = {
  root: "flex flex-col gap-2 text-start",
  row: "flex items-center gap-2 text-sm text-foreground",
  divider: "my-1 h-px bg-border",
} as const;
