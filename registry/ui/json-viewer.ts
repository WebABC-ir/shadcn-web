/**
 * `<sc-json-viewer>` — Zero-React Light DOM collapsible JSON tree inspector.
 * Renders arbitrary JSON via `setData(value)` using native `<details>` nodes
 * with type-coded badges and one-click copy-value buttons (ideal for Schema
 * `@graph`, MCP tool payloads, and database diagnostics).
 */
import { BaseHTMLElement } from "../lib/element";

export class ScJsonViewerElement extends BaseHTMLElement {
  connectedCallback() {
    this.classList.add("sc-json-viewer");
    if (!this.hasAttribute("role")) this.setAttribute("role", "tree");
    this.addEventListener("click", this.onClick);
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.onClick);
  }

  public setData(value: unknown, rootLabel = "root"): void {
    const container = document.createElement("div");
    container.className = jsonViewerPresets.body;
    container.setAttribute("dir", "ltr");
    container.append(this.buildNode(rootLabel, value, 0));
    this.replaceChildren(container);
  }

  private buildNode(key: string, value: unknown, depth: number): HTMLElement {
    if (value !== null && typeof value === "object") {
      const isArray = Array.isArray(value);
      const entries = isArray
        ? value.map((v, i) => [String(i), v] as const)
        : Object.entries(value as Record<string, unknown>);

      const details = document.createElement("details");
      details.className = jsonViewerPresets.branch;
      if (depth < 2) details.open = true;

      const summary = document.createElement("summary");
      summary.className = jsonViewerPresets.summary;

      const keyEl = document.createElement("span");
      keyEl.className = jsonViewerPresets.key;
      keyEl.textContent = key;

      const meta = document.createElement("span");
      meta.className = jsonViewerPresets.meta;
      meta.textContent = isArray
        ? `[${entries.length}]`
        : `{${entries.length}}`;

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = jsonViewerPresets.copy;
      copyBtn.setAttribute("data-json-copy", JSON.stringify(value, null, 2));
      copyBtn.textContent = "Copy";

      summary.append(keyEl, meta, copyBtn);
      details.append(summary);

      const children = document.createElement("div");
      children.className = jsonViewerPresets.children;
      for (const [childKey, childVal] of entries) {
        children.append(this.buildNode(childKey, childVal, depth + 1));
      }
      details.append(children);
      return details;
    }

    const row = document.createElement("div");
    row.className = jsonViewerPresets.leaf;

    const keyEl = document.createElement("span");
    keyEl.className = jsonViewerPresets.key;
    keyEl.textContent = `${key}:`;

    const valEl = document.createElement("span");
    valEl.setAttribute(
      "data-json-type",
      value === null ? "null" : typeof value,
    );
    valEl.className = jsonViewerPresets.value;
    valEl.textContent =
      typeof value === "string" ? `"${value}"` : String(value);

    row.append(keyEl, valEl);
    return row;
  }

  private onClick = (event: MouseEvent) => {
    const btn = (
      event.target as HTMLElement | null
    )?.closest<HTMLButtonElement>("[data-json-copy]");
    if (!btn || !this.contains(btn)) return;
    event.preventDefault();
    event.stopPropagation();
    const payload = btn.getAttribute("data-json-copy") ?? "";
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(payload).then(() => {
        btn.textContent = "Copied";
        setTimeout(() => {
          btn.textContent = "Copy";
        }, 1200);
      });
    }
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-json-viewer")
) {
  customElements.define("sc-json-viewer", ScJsonViewerElement);
}

export const jsonViewerPresets = {
  root: "overflow-hidden rounded-[var(--radius-lg)] border border-border bg-card p-3 text-start font-mono text-xs shadow-[var(--surface-shadow)]",
  body: "overflow-x-auto leading-relaxed",
  branch: "my-0.5",
  summary:
    "flex cursor-pointer list-none items-center gap-1.5 rounded-[var(--radius-sm)] px-1.5 py-0.5 hover:bg-muted/60",
  children: "ms-4 border-s border-border ps-2.5",
  leaf: "flex items-baseline gap-1.5 px-1.5 py-0.5",
  key: "font-medium text-foreground",
  meta: "text-[11px] text-muted-foreground",
  value: "break-all text-muted-foreground",
  copy: "ms-auto cursor-pointer rounded border border-border bg-background px-1.5 py-0.5 text-[10px] text-muted-foreground hover:text-foreground",
} as const;
