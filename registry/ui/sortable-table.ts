/**
 * `<sc-sortable-table>` — Zero-React Light DOM FLIP-animated sortable table wrapper.
 * Add `data-sort-key` on `<th>` headers and optional `data-sort-value` on `<td>` cells.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScSortableTableElement extends BaseHTMLElement {
  private sortCol = -1;
  private sortAsc = true;

  connectedCallback() {
    this.addEventListener("click", this.onClick);
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.onClick);
  }

  private onClick = (event: Event) => {
    const th = (event.target as Element | null)?.closest<HTMLTableCellElement>(
      "th[data-sort-key]",
    );
    if (!th || !this.contains(th)) return;
    const tr = th.parentElement;
    if (!tr) return;
    const colIndex = Array.from(tr.children).indexOf(th);
    if (colIndex < 0) return;

    if (this.sortCol === colIndex) {
      this.sortAsc = !this.sortAsc;
    } else {
      this.sortCol = colIndex;
      this.sortAsc = true;
    }

    this.querySelectorAll("th[data-sort-key]").forEach((h) => {
      h.removeAttribute("aria-sort");
    });
    th.setAttribute("aria-sort", this.sortAsc ? "ascending" : "descending");

    const tbody = this.querySelector("tbody");
    if (!tbody) return;
    const rows = Array.from(
      tbody.querySelectorAll<HTMLTableRowElement>(":scope > tr"),
    );
    if (rows.length < 2) return;

    const firstTops = new Map<HTMLTableRowElement, number>();
    for (const row of rows) {
      firstTops.set(row, row.getBoundingClientRect().top);
    }

    const dir = this.sortAsc ? 1 : -1;
    rows.sort((a, b) => {
      const ca = a.children[colIndex] as HTMLElement | undefined;
      const cb = b.children[colIndex] as HTMLElement | undefined;
      const va = (ca?.dataset.sortValue ?? ca?.textContent ?? "").trim();
      const vb = (cb?.dataset.sortValue ?? cb?.textContent ?? "").trim();
      const na = Number(va);
      const nb = Number(vb);
      if (
        va !== "" &&
        vb !== "" &&
        Number.isFinite(na) &&
        Number.isFinite(nb)
      ) {
        return (na - nb) * dir;
      }
      return (
        va.localeCompare(vb, undefined, {
          numeric: true,
          sensitivity: "base",
        }) * dir
      );
    });

    const frag = document.createDocumentFragment();
    for (const row of rows) frag.appendChild(row);
    tbody.appendChild(frag);

    const reduced =
      typeof window !== "undefined" &&
      !!window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (reduced) return;

    for (const row of rows) {
      const prev = firstTops.get(row) ?? 0;
      const dy = prev - row.getBoundingClientRect().top;
      if (Math.abs(dy) > 1 && typeof row.animate === "function") {
        row.animate(
          [
            { transform: `translate3d(0, ${dy}px, 0)` },
            { transform: "translate3d(0, 0, 0)" },
          ],
          { duration: 220, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
        );
      }
    }
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-sortable-table")
) {
  customElements.define("sc-sortable-table", ScSortableTableElement);
}

export const sortableTableClasses = {
  root: "block w-full overflow-x-auto",
} as const;
