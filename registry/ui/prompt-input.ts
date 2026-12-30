/**
 * `<sc-prompt-input>` — Zero-React Light DOM composable AI prompt bar.
 * Auto-grows its `<textarea>`, supports Enter-to-submit (Shift+Enter for newline),
 * live character/token estimate counter, busy/stop state, and emits
 * `sc-prompt-submit` (`{ value }`) and `sc-prompt-stop`.
 */
import { BaseHTMLElement } from "../lib/element";

export class ScPromptInputElement extends BaseHTMLElement {
  static observedAttributes = ["busy", "maxlength", "disabled"];

  connectedCallback() {
    this.classList.add("sc-prompt-input");
    this.addEventListener("input", this.onInput);
    this.addEventListener("keydown", this.onKeyDown);
    this.addEventListener("click", this.onClick);
    this.syncState();
  }

  disconnectedCallback() {
    this.removeEventListener("input", this.onInput);
    this.removeEventListener("keydown", this.onKeyDown);
    this.removeEventListener("click", this.onClick);
  }

  attributeChangedCallback() {
    this.syncState();
  }

  public get value(): string {
    return this.getTextarea()?.value ?? "";
  }

  public set value(next: string) {
    const ta = this.getTextarea();
    if (!ta) return;
    ta.value = next;
    this.autoResize(ta);
    this.syncState();
  }

  public submit(): void {
    if (this.hasAttribute("busy") || this.hasAttribute("disabled")) return;
    const text = this.value.trim();
    if (!text) return;
    this.dispatchEvent(
      new CustomEvent("sc-prompt-submit", {
        bubbles: true,
        detail: { value: text },
      }),
    );
  }

  public stop(): void {
    this.dispatchEvent(new CustomEvent("sc-prompt-stop", { bubbles: true }));
  }

  private getTextarea(): HTMLTextAreaElement | null {
    return this.querySelector<HTMLTextAreaElement>("textarea");
  }

  private autoResize(ta: HTMLTextAreaElement): void {
    ta.style.height = "auto";
    const maxH = Number(this.getAttribute("max-height") || 220);
    ta.style.height = `${Math.min(ta.scrollHeight, maxH)}px`;
  }

  private syncState(): void {
    const busy = this.hasAttribute("busy");
    const disabled = this.hasAttribute("disabled");
    const ta = this.getTextarea();
    const len = ta ? ta.value.length : 0;

    if (ta) {
      ta.disabled = disabled;
    }

    const counter = this.querySelector<HTMLElement>("[data-prompt-counter]");
    if (counter) {
      const approxTokens = Math.ceil(len / 4);
      counter.textContent = `${len} chars · ~${approxTokens} tok`;
    }

    const submitBtn = this.querySelector<HTMLButtonElement>(
      "[data-prompt-submit]",
    );
    if (submitBtn) {
      submitBtn.hidden = busy;
      submitBtn.disabled = disabled || len === 0;
    }

    const stopBtn = this.querySelector<HTMLButtonElement>("[data-prompt-stop]");
    if (stopBtn) {
      stopBtn.hidden = !busy;
      stopBtn.disabled = disabled;
    }
  }

  private onInput = (event: Event) => {
    const target = event.target as HTMLElement | null;
    if (target instanceof HTMLTextAreaElement) {
      this.autoResize(target);
      this.syncState();
    }
  };

  private onKeyDown = (event: KeyboardEvent) => {
    if (
      event.target instanceof HTMLTextAreaElement &&
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.isComposing
    ) {
      event.preventDefault();
      this.submit();
    }
  };

  private onClick = (event: MouseEvent) => {
    const el = event.target as HTMLElement | null;
    if (el?.closest("[data-prompt-submit]")) {
      event.preventDefault();
      this.submit();
      return;
    }
    if (el?.closest("[data-prompt-stop]")) {
      event.preventDefault();
      this.stop();
    }
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-prompt-input")
) {
  customElements.define("sc-prompt-input", ScPromptInputElement);
}

export const promptInputPresets = {
  root: "flex flex-col gap-2 rounded-[var(--radius-lg)] border border-input bg-card p-3 text-start shadow-[var(--surface-shadow)] focus-within:ring-2 focus-within:ring-ring",
  textarea:
    "w-full resize-none bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none",
  footer: "flex flex-wrap items-center justify-between gap-2 pt-1",
  actions: "flex items-center gap-1.5",
  counter: "font-mono text-[11px] tabular-nums text-muted-foreground",
} as const;
