/**
 * `<sc-tag-input>` — Zero-React Light DOM chip/tag input.
 * Enter or comma adds a tag; Backspace highlights then removes the last tag.
 * Syncs comma-separated values to an internal hidden `<input>` when `name` is set.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScTagInputElement extends BaseHTMLElement {
  private tags: string[] = [];
  private armedRemove = false;
  private chipsEl: HTMLDivElement | null = null;
  private inputEl: HTMLInputElement | null = null;
  private hiddenEl: HTMLInputElement | null = null;

  connectedCallback() {
    if (!this.chipsEl) {
      const initial = (this.getAttribute("value") || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      this.tags = Array.from(new Set(initial));

      this.chipsEl = document.createElement("div");
      this.chipsEl.className = "sc-tag-chips";

      this.inputEl = document.createElement("input");
      this.inputEl.type = "text";
      this.inputEl.className = "sc-tag-field";
      this.inputEl.placeholder =
        this.getAttribute("placeholder") || "Add item…";

      if (this.hasAttribute("name")) {
        this.hiddenEl = document.createElement("input");
        this.hiddenEl.type = "hidden";
        this.hiddenEl.name = this.getAttribute("name") || "";
      }

      this.replaceChildren(
        this.chipsEl,
        this.inputEl,
        ...(this.hiddenEl ? [this.hiddenEl] : []),
      );
      this.inputEl.addEventListener("keydown", this.onKeyDown);
      this.chipsEl.addEventListener("click", this.onChipClick);
    }
    this.render();
  }

  disconnectedCallback() {
    this.inputEl?.removeEventListener("keydown", this.onKeyDown);
    this.chipsEl?.removeEventListener("click", this.onChipClick);
  }

  public get value(): string[] {
    return [...this.tags];
  }

  public addTag(raw: string): boolean {
    const clean = raw.trim();
    if (!clean || this.tags.includes(clean)) return false;
    this.tags.push(clean);
    this.armedRemove = false;
    this.render();
    this.emit();
    return true;
  }

  public removeTag(tag: string): void {
    const next = this.tags.filter((t) => t !== tag);
    if (next.length === this.tags.length) return;
    this.tags = next;
    this.armedRemove = false;
    this.render();
    this.emit();
  }

  private emit() {
    this.dispatchEvent(
      new CustomEvent("sc:change", {
        bubbles: true,
        detail: { tags: [...this.tags] },
      }),
    );
  }

  private render() {
    if (!this.chipsEl) return;
    const frag = document.createDocumentFragment();
    this.tags.forEach((tag, i) => {
      const chip = document.createElement("span");
      chip.className = "sc-tag-chip";
      if (this.armedRemove && i === this.tags.length - 1)
        chip.dataset.armed = "1";
      const txt = document.createElement("span");
      txt.textContent = tag;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sc-tag-remove";
      btn.dataset.tag = tag;
      btn.setAttribute("aria-label", `Remove ${tag}`);
      btn.textContent = "×";
      chip.append(txt, btn);
      frag.appendChild(chip);
    });
    this.chipsEl.replaceChildren(frag);
    if (this.hiddenEl) this.hiddenEl.value = this.tags.join(",");
  }

  private onKeyDown = (e: KeyboardEvent) => {
    if (!this.inputEl) return;
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      if (this.addTag(this.inputEl.value)) this.inputEl.value = "";
      return;
    }
    if (e.key === "Backspace" && !this.inputEl.value && this.tags.length) {
      if (this.armedRemove) {
        this.tags.pop();
        this.armedRemove = false;
        this.render();
        this.emit();
      } else {
        this.armedRemove = true;
        this.render();
      }
      return;
    }
    if (this.armedRemove) {
      this.armedRemove = false;
      this.render();
    }
  };

  private onChipClick = (e: MouseEvent) => {
    const btn = (e.target as HTMLElement | null)?.closest<HTMLButtonElement>(
      ".sc-tag-remove",
    );
    if (btn?.dataset.tag) this.removeTag(btn.dataset.tag);
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-tag-input")
) {
  customElements.define("sc-tag-input", ScTagInputElement);
}

export const tagInputClasses = {
  root: "flex flex-wrap items-center gap-1.5 rounded-md border border-input bg-background px-2.5 py-1.5 text-sm focus-within:ring-2 focus-within:ring-ring",
} as const;
