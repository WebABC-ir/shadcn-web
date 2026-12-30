/**
 * `<sc-phone-input>` — Zero-React Light DOM international & Persian-aware phone input.
 * Pairs a country dial-code `<select>` with an LTR-enforced `<input type="tel">`
 * inside RTL or LTR layouts, normalizes Persian/Arabic-Indic numerals to ASCII digits,
 * and dispatches `sc-phone-change` with `{ dialCode, national, e164 }`.
 */
import { BaseHTMLElement } from "../lib/element";

const DIGIT_MAP: Record<string, string> = {
  "۰": "0",
  "۱": "1",
  "۲": "2",
  "۳": "3",
  "۴": "4",
  "۵": "5",
  "۶": "6",
  "۷": "7",
  "۸": "8",
  "۹": "9",
  "٠": "0",
  "١": "1",
  "٢": "2",
  "٣": "3",
  "٤": "4",
  "٥": "5",
  "٦": "6",
  "٧": "7",
  "٨": "8",
  "٩": "9",
};

export function normalizePhoneDigits(raw: string): string {
  let out = "";
  for (const ch of raw) {
    const mapped = DIGIT_MAP[ch] ?? ch;
    if (mapped >= "0" && mapped <= "9") {
      out += mapped;
    }
  }
  return out;
}

export class ScPhoneInputElement extends BaseHTMLElement {
  connectedCallback() {
    this.classList.add("sc-phone-input");
    const input = this.getInput();
    if (input) {
      input.setAttribute("dir", "ltr");
      input.setAttribute("inputmode", "tel");
    }
    this.addEventListener("input", this.onChange);
    this.addEventListener("change", this.onChange);
  }

  disconnectedCallback() {
    this.removeEventListener("input", this.onChange);
    this.removeEventListener("change", this.onChange);
  }

  public get e164(): string {
    const dial = this.getDialCode().replace(/[^+\d]/g, "");
    const digits = normalizePhoneDigits(this.getInput()?.value ?? "").replace(
      /^0+/,
      "",
    );
    return digits ? `${dial}${digits}` : "";
  }

  private getSelect(): HTMLSelectElement | null {
    return this.querySelector<HTMLSelectElement>("select");
  }

  private getInput(): HTMLInputElement | null {
    return this.querySelector<HTMLInputElement>("input");
  }

  private getDialCode(): string {
    return (
      this.getSelect()?.value || this.getAttribute("default-dial") || "+98"
    );
  }

  private onChange = (event: Event) => {
    const input = this.getInput();
    if (input && event.target === input) {
      const normalized = normalizePhoneDigits(input.value);
      if (input.value !== normalized) {
        input.value = normalized;
      }
    }
    this.dispatchEvent(
      new CustomEvent("sc-phone-change", {
        bubbles: true,
        detail: {
          dialCode: this.getDialCode(),
          national: normalizePhoneDigits(input?.value ?? ""),
          e164: this.e164,
        },
      }),
    );
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-phone-input")
) {
  customElements.define("sc-phone-input", ScPhoneInputElement);
}

export const phoneInputPresets = {
  root: "flex items-stretch overflow-hidden rounded-[var(--radius-md)] border border-input bg-background focus-within:ring-2 focus-within:ring-ring",
  select:
    "shrink-0 border-e border-input bg-muted/40 px-2.5 py-2 text-xs font-medium text-foreground focus:outline-none",
  input:
    "min-w-0 flex-1 bg-transparent px-3 py-2 font-mono text-sm tabular-nums text-foreground placeholder:text-muted-foreground focus:outline-none",
} as const;
