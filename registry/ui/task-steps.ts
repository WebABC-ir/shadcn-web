/**
 * `<sc-task-steps>` — Zero-React Light DOM live step narration for async operations.
 * Supports declarative `<li data-status="pending|active|done|error">` children or
 * imperative `setSteps([...])` updates.
 */
import { BaseHTMLElement } from "../lib/element";
export interface ScTaskStepItem {
  id: string;
  label: string;
  status: "pending" | "active" | "done" | "error";
}

export class ScTaskStepsElement extends BaseHTMLElement {
  connectedCallback() {
    if (!this.hasAttribute("role")) this.setAttribute("role", "status");
    if (!this.hasAttribute("aria-live"))
      this.setAttribute("aria-live", "polite");
  }

  public setSteps(steps: ScTaskStepItem[]): void {
    const frag = document.createDocumentFragment();
    for (const step of steps) {
      const row = document.createElement("div");
      row.className = "ui-task-step";
      row.dataset.stepId = step.id;
      row.dataset.status = step.status;

      const icon = document.createElement("span");
      icon.setAttribute("aria-hidden", "true");
      if (step.status === "active") {
        icon.className = "ui-motion-spinner";
      } else if (step.status === "done") {
        icon.textContent = "✓";
      } else if (step.status === "error") {
        icon.textContent = "✕";
      } else {
        icon.textContent = "○";
      }

      const text = document.createElement("span");
      text.textContent = step.label;
      row.append(icon, text);
      frag.appendChild(row);
    }
    this.replaceChildren(frag);
  }
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-task-steps")
) {
  customElements.define("sc-task-steps", ScTaskStepsElement);
}

export const taskStepsClasses = {
  root: "flex flex-col gap-1.5 text-xs",
  step: "flex items-center gap-2 text-muted-foreground data-[status=active]:font-medium data-[status=active]:text-foreground data-[status=done]:text-foreground data-[status=error]:text-destructive",
} as const;
