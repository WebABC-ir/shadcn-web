/**
 * `<sc-data-table>` — Zero-React Light DOM progressive enhancement for `<table>`.
 * Supports client-side sorting on `th[data-sort]` (`aria-sort`) and instant row
 * filtering via `input[data-filter]`.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScDataTableElement extends BaseHTMLElement {
  private sortColumn = -1;
  private sortDirection: "ascending" | "descending" = "ascending";

  connectedCallback() {
    this.addEventListener("click", this.handleClick);
    this.addEventListener("input", this.handleInput);
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.handleClick);
    this.removeEventListener("input", this.handleInput);
  }

  private handleClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const header = target.closest<HTMLTableCellElement>("th[data-sort]");
    if (!header) return;

    const colIndex = header.cellIndex;
    if (this.sortColumn === colIndex) {
      this.sortDirection =
        this.sortDirection === "ascending" ? "descending" : "ascending";
    } else {
      this.sortColumn = colIndex;
      this.sortDirection = "ascending";
    }

    this.querySelectorAll<HTMLTableCellElement>("th[data-sort]").forEach(
      (th) => {
        th.setAttribute(
          "aria-sort",
          th === header ? this.sortDirection : "none",
        );
      },
    );

    const tbody = this.querySelector("tbody");
    if (!tbody) return;
    const rows = Array.from(tbody.querySelectorAll<HTMLTableRowElement>("tr"));
    const sortType = header.getAttribute("data-sort") ?? "text";

    rows.sort((a, b) => {
      const aRaw = (a.cells[colIndex]?.textContent ?? "").trim();
      const bRaw = (b.cells[colIndex]?.textContent ?? "").trim();
      const cmp =
        sortType === "number"
          ? Number.parseFloat(aRaw) - Number.parseFloat(bRaw)
          : aRaw.localeCompare(bRaw, undefined, { numeric: true });
      return this.sortDirection === "ascending" ? cmp : -cmp;
    });

    for (const row of rows) {
      tbody.appendChild(row);
    }

    this.dispatchEvent(
      new CustomEvent("sortchange", {
        bubbles: true,
        detail: { column: colIndex, direction: this.sortDirection },
      }),
    );
  };

  private handleInput = (event: Event) => {
    const target = event.target;
    if (
      !(target instanceof HTMLInputElement) ||
      !target.matches("[data-filter]")
    ) {
      return;
    }
    const query = target.value.trim().toLowerCase();
    const tbody = this.querySelector("tbody");
    if (!tbody) return;

    let visibleCount = 0;
    tbody.querySelectorAll<HTMLTableRowElement>("tr").forEach((row) => {
      const matches =
        query.length === 0 ||
        (row.textContent ?? "").toLowerCase().includes(query);
      row.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    const empty = this.querySelector<HTMLElement>("[data-empty]");
    if (empty) {
      empty.hidden = visibleCount > 0;
    }

    this.dispatchEvent(
      new CustomEvent("filterchange", {
        bubbles: true,
        detail: { query, visibleCount },
      }),
    );
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-data-table")
) {
  customElements.define("sc-data-table", ScDataTableElement);
}

export const dataTableClasses = {
  root: "flex flex-col gap-3 text-start",
  toolbar: "flex flex-wrap items-center justify-between gap-2",
  tableWrap: "overflow-x-auto rounded-[var(--radius-lg)] border border-border",
  table: "w-full border-collapse text-start text-sm",
  th: "border-b border-border bg-muted/50 px-3 py-2 text-start text-xs font-medium text-muted-foreground",
  td: "border-b border-border px-3 py-2 text-start text-sm text-foreground",
} as const;
