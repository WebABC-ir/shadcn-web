/**
 * `<sc-form>` — Zero-React Light DOM Base UI-parity form validation orchestrator.
 * Wrap a native `<form>` element. Maps HTML5 `ValidityState` and imperative
 * `setErrors({ field: "message" })` onto `[data-field-error="<name>"]` slots
 * and sets `aria-invalid="true"` automatically.
 */
import { BaseHTMLElement } from "../lib/element";

export class ScFormElement extends BaseHTMLElement {
  private form: HTMLFormElement | null = null;

  connectedCallback() {
    this.form = this.querySelector("form");
    if (!this.form) return;
    this.form.setAttribute("novalidate", "");
    this.form.addEventListener("submit", this.onSubmit);
    this.form.addEventListener("input", this.onFieldInput);
    this.form.addEventListener("blur", this.onFieldBlur, true);
  }

  disconnectedCallback() {
    if (!this.form) return;
    this.form.removeEventListener("submit", this.onSubmit);
    this.form.removeEventListener("input", this.onFieldInput);
    this.form.removeEventListener("blur", this.onFieldBlur, true);
  }

  public setErrors(errors: Record<string, string>): void {
    this.clearErrors();
    let firstInvalid: HTMLElement | null = null;

    for (const [name, message] of Object.entries(errors)) {
      const control = this.findControl(name);
      if (control) {
        control.setAttribute("aria-invalid", "true");
        control.setAttribute("data-invalid", "");
        if (!firstInvalid) firstInvalid = control;
      }
      this.setErrorSlot(name, message);
    }

    if (firstInvalid) firstInvalid.focus();
  }

  public clearErrors(): void {
    if (!this.form) return;
    for (const el of this.form.querySelectorAll<HTMLElement>(
      "[aria-invalid]",
    )) {
      el.removeAttribute("aria-invalid");
      el.removeAttribute("data-invalid");
    }
    for (const slot of this.form.querySelectorAll<HTMLElement>(
      "[data-field-error]",
    )) {
      slot.textContent = "";
      slot.hidden = true;
    }
  }

  public validate(): boolean {
    if (!this.form) return true;
    const errors: Record<string, string> = {};
    const controls = Array.from(this.form.elements);

    for (const el of controls) {
      if (!(
        el instanceof HTMLInputElement ||
        el instanceof HTMLTextAreaElement ||
        el instanceof HTMLSelectElement
      )) {
        continue;
      }
      if (!el.name || el.disabled) continue;
      if (!el.checkValidity()) {
        errors[el.name] = el.validationMessage || "Invalid value";
      }
    }

    if (Object.keys(errors).length > 0) {
      this.setErrors(errors);
      this.dispatchEvent(
        new CustomEvent("sc:invalid", { bubbles: true, detail: { errors } }),
      );
      return false;
    }

    this.clearErrors();
    return true;
  }

  private findControl(name: string): HTMLElement | null {
    if (!this.form) return null;
    for (const el of Array.from(this.form.elements)) {
      if (
        (el instanceof HTMLInputElement ||
          el instanceof HTMLTextAreaElement ||
          el instanceof HTMLSelectElement) &&
        el.name === name
      ) {
        return el;
      }
    }
    return null;
  }

  private setErrorSlot(name: string, message: string): void {
    if (!this.form) return;
    const slots = this.form.querySelectorAll<HTMLElement>("[data-field-error]");
    for (const slot of slots) {
      if (slot.getAttribute("data-field-error") === name) {
        slot.textContent = message;
        slot.hidden = !message;
        if (!slot.hasAttribute("role")) slot.setAttribute("role", "alert");
      }
    }
  }

  private onSubmit = (event: SubmitEvent) => {
    if (!this.validate()) {
      event.preventDefault();
      return;
    }
    if (!this.form) return;
    const data = Object.fromEntries(new FormData(this.form).entries());
    const custom = new CustomEvent("sc:submit", {
      bubbles: true,
      cancelable: true,
      detail: { data },
    });
    if (!this.dispatchEvent(custom)) {
      event.preventDefault();
    }
  };

  private onFieldInput = (event: Event) => {
    const el = event.target;
    if (
      !(
        el instanceof HTMLInputElement ||
        el instanceof HTMLTextAreaElement ||
        el instanceof HTMLSelectElement
      ) ||
      !el.name
    ) {
      return;
    }
    if (el.getAttribute("aria-invalid") === "true" && el.checkValidity()) {
      el.removeAttribute("aria-invalid");
      el.removeAttribute("data-invalid");
      this.setErrorSlot(el.name, "");
    }
  };

  private onFieldBlur = (event: FocusEvent) => {
    const el = event.target;
    if (
      !(
        el instanceof HTMLInputElement ||
        el instanceof HTMLTextAreaElement ||
        el instanceof HTMLSelectElement
      ) ||
      !el.name ||
      el.disabled
    ) {
      return;
    }
    if (!el.checkValidity()) {
      el.setAttribute("aria-invalid", "true");
      el.setAttribute("data-invalid", "");
      this.setErrorSlot(el.name, el.validationMessage || "Invalid value");
    }
  };
}

if (typeof customElements !== "undefined" && !customElements.get("sc-form")) {
  customElements.define("sc-form", ScFormElement);
}

export const formClasses = {
  root: "flex flex-col gap-4 text-start",
  error: "text-xs font-medium text-destructive",
} as const;
