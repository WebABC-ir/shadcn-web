/**
 * `<sc-trace>` — Zero-React Light DOM collapsible agent reasoning & tool trace.
 * Mirrors shadcn/ui 2026 Trace: renders a vertical list of step lines with
 * `status="pending|running|done|error"` and expandable `[data-trace-panel]`
 * blocks for tool arguments, terminal output, or `<sc-code-block>` snippets.
 */
import { BaseHTMLElement } from "../lib/element";

export interface ScTraceStep {
  id: string;
  label: string;
  status: "pending" | "running" | "done" | "error";
  detail?: string;
  duration?: string;
}

export class ScTraceElement extends BaseHTMLElement {
  connectedCallback() {
    if (!this.hasAttribute("role")) this.setAttribute("role", "list");
    this.addEventListener("click", this.onClick);
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.onClick);
  }

  public setSteps(steps: ScTraceStep[]): void {
    const frag = document.createDocumentFragment();
    for (const step of steps) {
      const item = document.createElement("div");
      item.setAttribute("role", "listitem");
      item.setAttribute("data-trace-step", step.id);
      item.setAttribute("data-status", step.status);
      item.className = tracePresets.step;

      const trigger = document.createElement("button");
      trigger.type = "button";
      trigger.setAttribute("data-trace-trigger", "");
      trigger.setAttribute("aria-expanded", "false");
      trigger.className = tracePresets.trigger;

      const dot = document.createElement("span");
      dot.setAttribute("aria-hidden", "true");
      dot.textContent =
        step.status === "done"
          ? "✓"
          : step.status === "error"
            ? "✕"
            : step.status === "running"
              ? "◌"
              : "○";

      const label = document.createElement("span");
      label.className = "flex-1 truncate text-start";
      label.textContent = step.label;
      trigger.append(dot, label);

      if (step.duration) {
        const dur = document.createElement("span");
        dur.className = tracePresets.duration;
        dur.textContent = step.duration;
        trigger.append(dur);
      }

      item.append(trigger);

      if (step.detail) {
        const panel = document.createElement("div");
        panel.setAttribute("data-trace-panel", "");
        panel.hidden = true;
        panel.className = tracePresets.panel;
        panel.textContent = step.detail;
        item.append(panel);
      }

      frag.append(item);
    }
    this.replaceChildren(frag);
  }

  private onClick = (event: MouseEvent) => {
    const trigger = (event.target as HTMLElement | null)?.closest<HTMLElement>(
      "[data-trace-trigger]",
    );
    if (!trigger || !this.contains(trigger)) return;
    const step = trigger.closest<HTMLElement>("[data-trace-step]");
    const panel = step?.querySelector<HTMLElement>("[data-trace-panel]");
    if (!panel) return;

    const expanded = trigger.getAttribute("aria-expanded") === "true";
    trigger.setAttribute("aria-expanded", expanded ? "false" : "true");
    panel.hidden = expanded;
  };
}

if (typeof customElements !== "undefined" && !customElements.get("sc-trace")) {
  customElements.define("sc-trace", ScTraceElement);
}

export const tracePresets = {
  root: "flex flex-col gap-1.5 text-start text-xs",
  step: "flex flex-col rounded-[var(--radius-sm)] border border-transparent data-[status=error]:text-destructive",
  trigger:
    "flex w-full cursor-pointer items-center gap-2 rounded-[var(--radius-sm)] px-2 py-1 text-start text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
  duration: "ms-auto shrink-0 font-mono text-[11px] tabular-nums opacity-70",
  panel:
    "ms-5 mt-1 rounded-[var(--radius-sm)] border border-border bg-muted/40 p-2.5 font-mono text-[11px] text-foreground whitespace-pre-wrap",
} as const;
