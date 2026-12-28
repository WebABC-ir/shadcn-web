/**
 * `<sc-questionnaire>` — Zero-React Light DOM interactive clarifying Q&A card.
 * Mirrors shadcn/ui 2026 Questionnaire: supports single or multi-select
 * (`multiple` attribute) `[data-option]` buttons, optional `[data-other-input]`
 * free-text input, and `[data-submit]` button dispatching `sc:submit`.
 */
import { BaseHTMLElement } from "../lib/element";

export class ScQuestionnaireElement extends BaseHTMLElement {
  connectedCallback() {
    if (!this.hasAttribute("role")) this.setAttribute("role", "group");
    this.addEventListener("click", this.onClick);
    this.syncOptionStates();
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.onClick);
  }

  public get selected(): string[] {
    const picked = Array.from(
      this.querySelectorAll<HTMLElement>(
        '[data-option][aria-pressed="true"], [data-option][data-selected="true"]',
      ),
    ).map(
      (el) => el.getAttribute("data-value") ?? el.textContent?.trim() ?? "",
    );

    const other = this.querySelector<HTMLInputElement | HTMLTextAreaElement>(
      "[data-other-input]",
    );
    const otherVal = other?.value.trim();
    if (otherVal) picked.push(otherVal);
    return picked.filter(Boolean);
  }

  private get isMultiple(): boolean {
    return this.hasAttribute("multiple");
  }

  private syncOptionStates(): void {
    const options = this.querySelectorAll<HTMLElement>("[data-option]");
    for (const opt of options) {
      if (!opt.hasAttribute("aria-pressed")) {
        opt.setAttribute(
          "aria-pressed",
          opt.getAttribute("data-selected") === "true" ? "true" : "false",
        );
      }
    }
  }

  private onClick = (event: MouseEvent) => {
    const target = event.target as HTMLElement | null;
    if (!target) return;

    const option = target.closest<HTMLElement>("[data-option]");
    if (option && this.contains(option)) {
      const wasSelected = option.getAttribute("aria-pressed") === "true";
      if (!this.isMultiple) {
        for (const el of this.querySelectorAll<HTMLElement>("[data-option]")) {
          el.setAttribute("aria-pressed", "false");
          el.removeAttribute("data-selected");
        }
      }
      const next = !wasSelected;
      option.setAttribute("aria-pressed", next ? "true" : "false");
      if (next) option.setAttribute("data-selected", "true");
      else option.removeAttribute("data-selected");

      this.dispatchEvent(
        new CustomEvent("sc:change", {
          bubbles: true,
          detail: { selected: this.selected },
        }),
      );
      return;
    }

    const submit = target.closest<HTMLElement>("[data-submit]");
    if (submit && this.contains(submit)) {
      this.dispatchEvent(
        new CustomEvent("sc:submit", {
          bubbles: true,
          detail: { selected: this.selected },
        }),
      );
    }
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-questionnaire")
) {
  customElements.define("sc-questionnaire", ScQuestionnaireElement);
}

export const questionnairePresets = {
  root: "flex flex-col gap-3 rounded-[var(--radius-lg)] border border-border bg-card p-4 text-start shadow-[var(--surface-shadow)]",
  prompt: "text-sm font-medium text-foreground",
  options: "flex flex-col gap-2",
  option:
    "flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--radius-md)] border border-border bg-background px-3 py-2 text-start text-sm text-foreground transition-colors hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[selected=true]:border-primary data-[selected=true]:bg-primary/5 data-[selected=true]:font-medium",
  footer: "flex items-center justify-end gap-2 pt-1",
} as const;
