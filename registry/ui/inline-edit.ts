/**
 * `<sc-inline-edit>` — Zero-React Light DOM click-to-edit inline text control.
 * Switches between `[data-inline-display]` and `[data-inline-editor]` on click,
 * commits on Enter or `[data-inline-save]`, reverts on Escape or `[data-inline-cancel]`,
 * and dispatches `inlinechange`.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScInlineEditElement extends BaseHTMLElement {
  private originalValue = "";

  connectedCallback() {
    const input = this.getInput();
    this.originalValue = this.getAttribute("value") ?? input?.value ?? "";
    this.syncDisplay(this.originalValue);
    this.setEditing(false);
    this.addEventListener("click", this.handleClick);
    this.addEventListener("keydown", this.handleKeyDown);
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.handleClick);
    this.removeEventListener("keydown", this.handleKeyDown);
  }

  private getDisplay(): HTMLElement | null {
    return this.querySelector<HTMLElement>("[data-inline-display]");
  }

  private getEditor(): HTMLElement | null {
    return this.querySelector<HTMLElement>("[data-inline-editor]");
  }

  private getInput(): HTMLInputElement | null {
    return this.querySelector<HTMLInputElement>("[data-inline-input]");
  }

  private syncDisplay(value: string) {
    const display = this.getDisplay();
    if (display) display.textContent = value;
    this.setAttribute("value", value);
  }

  setEditing(editing: boolean) {
    const display = this.getDisplay();
    const editor = this.getEditor();
    const input = this.getInput();

    this.toggleAttribute("data-editing", editing);
    if (display) display.hidden = editing;
    if (editor) editor.hidden = !editing;

    if (editing && input) {
      input.value = this.originalValue;
      input.focus();
      input.select();
    }
  }

  commit() {
    const input = this.getInput();
    const nextValue = (input?.value ?? "").trim() || this.originalValue;
    this.originalValue = nextValue;
    this.syncDisplay(nextValue);
    this.setEditing(false);
    this.getDisplay()?.focus();
    this.dispatchEvent(
      new CustomEvent("inlinechange", {
        bubbles: true,
        detail: { value: nextValue },
      }),
    );
  }

  cancel() {
    this.setEditing(false);
    this.getDisplay()?.focus();
  }

  private handleClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    if (target.closest("[data-inline-display]")) {
      this.setEditing(true);
    } else if (target.closest("[data-inline-save]")) {
      this.commit();
    } else if (target.closest("[data-inline-cancel]")) {
      this.cancel();
    }
  };

  private handleKeyDown = (event: KeyboardEvent) => {
    if (!this.hasAttribute("data-editing")) return;
    if (event.key === "Enter") {
      event.preventDefault();
      this.commit();
    } else if (event.key === "Escape") {
      event.preventDefault();
      this.cancel();
    }
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-inline-edit")
) {
  customElements.define("sc-inline-edit", ScInlineEditElement);
}

export const inlineEditClasses = {
  root: "inline-flex items-center gap-2 text-start",
  display:
    "inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-transparent px-2 py-1 text-sm font-medium text-foreground hover:border-border hover:bg-accent",
  editor: "inline-flex items-center gap-1.5",
} as const;
