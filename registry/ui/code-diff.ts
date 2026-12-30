/**
 * `<sc-code-diff>` — Zero-React Light DOM unified code & text diff viewer.
 * Computes line-level LCS diffs between `before` and `after` strings via `setDiff()`
 * with RTL-safe logical inline borders and accessible `+`/`-`/` ` markers.
 */
import { BaseHTMLElement } from "../lib/element";

export interface ScDiffLine {
  type: "context" | "add" | "remove";
  text: string;
  oldNum?: number;
  newNum?: number;
}

function computeLineDiff(beforeText: string, afterText: string): ScDiffLine[] {
  const a = beforeText === "" ? [] : beforeText.split("\n");
  const b = afterText === "" ? [] : afterText.split("\n");
  const m = a.length;
  const n = b.length;

  const dp: number[][] = Array.from({ length: m + 1 }, () =>
    new Array<number>(n + 1).fill(0),
  );

  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      dp[i]![j] =
        a[i] === b[j]
          ? (dp[i + 1]?.[j + 1] ?? 0) + 1
          : Math.max(dp[i + 1]?.[j] ?? 0, dp[i]?.[j + 1] ?? 0);
    }
  }

  const lines: ScDiffLine[] = [];
  let i = 0;
  let j = 0;
  let oldNum = 1;
  let newNum = 1;

  while (i < m && j < n) {
    if (a[i] === b[j]) {
      lines.push({ type: "context", text: a[i] ?? "", oldNum, newNum });
      i++;
      j++;
      oldNum++;
      newNum++;
    } else if ((dp[i + 1]?.[j] ?? 0) >= (dp[i]?.[j + 1] ?? 0)) {
      lines.push({ type: "remove", text: a[i] ?? "", oldNum });
      i++;
      oldNum++;
    } else {
      lines.push({ type: "add", text: b[j] ?? "", newNum });
      j++;
      newNum++;
    }
  }
  while (i < m) {
    lines.push({ type: "remove", text: a[i] ?? "", oldNum });
    i++;
    oldNum++;
  }
  while (j < n) {
    lines.push({ type: "add", text: b[j] ?? "", newNum });
    j++;
    newNum++;
  }
  return lines;
}

export class ScCodeDiffElement extends BaseHTMLElement {
  connectedCallback() {
    this.classList.add("sc-code-diff");
    if (!this.hasAttribute("role")) this.setAttribute("role", "region");
  }

  public setDiff(beforeText: string, afterText: string): ScDiffLine[] {
    const lines = computeLineDiff(beforeText, afterText);
    const frag = document.createDocumentFragment();
    const list = document.createElement("div");
    list.className = codeDiffPresets.body;
    list.setAttribute("dir", "ltr");

    for (const line of lines) {
      const row = document.createElement("div");
      row.setAttribute("data-diff-type", line.type);
      row.className =
        line.type === "add"
          ? codeDiffPresets.add
          : line.type === "remove"
            ? codeDiffPresets.remove
            : codeDiffPresets.context;

      const gutter = document.createElement("span");
      gutter.className = codeDiffPresets.gutter;
      gutter.textContent = `${line.oldNum ?? ""} ${line.newNum ?? ""}`.trim();

      const marker = document.createElement("span");
      marker.className = codeDiffPresets.marker;
      marker.setAttribute("aria-hidden", "true");
      marker.textContent =
        line.type === "add" ? "+" : line.type === "remove" ? "-" : " ";

      const content = document.createElement("span");
      content.className = codeDiffPresets.content;
      content.textContent = line.text;

      row.append(gutter, marker, content);
      list.append(row);
    }

    frag.append(list);
    this.replaceChildren(frag);
    return lines;
  }
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-code-diff")
) {
  customElements.define("sc-code-diff", ScCodeDiffElement);
}

export const codeDiffPresets = {
  root: "overflow-hidden rounded-[var(--radius-lg)] border border-border bg-card text-start font-mono text-xs shadow-[var(--surface-shadow)]",
  body: "overflow-x-auto divide-y divide-border/40",
  context: "flex items-start gap-2 px-3 py-1 text-foreground",
  add: "flex items-start gap-2 border-s-2 border-emerald-500 bg-emerald-500/10 px-3 py-1 text-foreground",
  remove:
    "flex items-start gap-2 border-s-2 border-destructive bg-destructive/10 px-3 py-1 text-foreground",
  gutter:
    "w-12 shrink-0 select-none text-end tabular-nums text-[11px] text-muted-foreground",
  marker: "w-3 shrink-0 select-none font-semibold",
  content: "min-w-0 flex-1 whitespace-pre-wrap break-all",
} as const;
