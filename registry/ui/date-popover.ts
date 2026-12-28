/**
 * `<sc-date-popover>` — Zero-React Light DOM single-date or date-range popover picker.
 * Syncs selected ISO date (`YYYY-MM-DD` or `YYYY-MM-DD to YYYY-MM-DD`) to `[data-dp-input]`
 * and localized label to `[data-dp-display]`. Supports `mode="single"|"range"`, `min`,
 * `max`, `week-start`, `placeholder`, `locale`, Today/Clear actions, Escape/outside-click
 * close with focus restoration, and `datechange` + `shadcn:date-change` events.
 */
import { BaseHTMLElement } from "../lib/element";
function toIso(year: number, monthIndex: number, day: number): string {
  return `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function parseIso(str: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(str)) return null;
  const parts = str.split("-").map(Number);
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

export class ScDatePopoverElement extends BaseHTMLElement {
  private mode: "single" | "range" = "single";
  private minIso = "";
  private maxIso = "";
  private weekStart = 0;
  private placeholder = "";
  private todayIso = "";
  private startIso = "";
  private endIso = "";
  private viewYear = new Date().getFullYear();
  private viewMonth = new Date().getMonth();
  private monthFmt!: Intl.DateTimeFormat;
  private dayFmt!: Intl.DateTimeFormat;
  private weekdayFmt!: Intl.DateTimeFormat;

  connectedCallback() {
    this.mode =
      (this.getAttribute("mode") ?? this.dataset.mode) === "range"
        ? "range"
        : "single";
    this.minIso = this.getAttribute("min") ?? this.dataset.min ?? "";
    this.maxIso = this.getAttribute("max") ?? this.dataset.max ?? "";
    this.weekStart =
      Number(this.getAttribute("week-start") ?? this.dataset.weekStart ?? 0) ||
      0;
    this.placeholder =
      this.getAttribute("placeholder") ?? this.dataset.placeholder ?? "";
    const locale =
      this.getAttribute("locale") ?? this.dataset.locale ?? undefined;

    const now = new Date();
    this.todayIso = toIso(now.getFullYear(), now.getMonth(), now.getDate());

    const input = this.getInput();
    if (input?.value) {
      const split = input.value.split(" to ");
      if (split[0] && parseIso(split[0])) {
        this.startIso = split[0];
      }
      if (this.mode === "range" && split[1] && parseIso(split[1])) {
        this.endIso = split[1];
      }
    }

    const initialDate = parseIso(this.startIso) ?? now;
    this.viewYear = initialDate.getFullYear();
    this.viewMonth = initialDate.getMonth();

    try {
      this.monthFmt = new Intl.DateTimeFormat(locale, {
        month: "long",
        year: "numeric",
      });
      this.dayFmt = new Intl.DateTimeFormat(locale, {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
      this.weekdayFmt = new Intl.DateTimeFormat(locale, { weekday: "narrow" });
    } catch {
      this.monthFmt = new Intl.DateTimeFormat(undefined, {
        month: "long",
        year: "numeric",
      });
      this.dayFmt = new Intl.DateTimeFormat(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
      this.weekdayFmt = new Intl.DateTimeFormat(undefined, {
        weekday: "narrow",
      });
    }

    this.renderWeekdays();

    this.addEventListener("click", this.handleClick);
    this.addEventListener("keydown", this.handleKeyDown);
    document.addEventListener("click", this.handleDocumentClick);

    if (this.startIso) {
      this.syncDisplay();
    }
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.handleClick);
    this.removeEventListener("keydown", this.handleKeyDown);
    document.removeEventListener("click", this.handleDocumentClick);
  }

  private getTrigger(): HTMLButtonElement | null {
    return this.querySelector<HTMLButtonElement>(
      "[data-dp-trigger], .bcx-datepicker__trigger",
    );
  }

  private getDisplay(): HTMLElement | null {
    return this.querySelector<HTMLElement>(
      "[data-dp-display], .bcx-datepicker__display",
    );
  }

  private getInput(): HTMLInputElement | null {
    return this.querySelector<HTMLInputElement>(
      "[data-dp-input], .bcx-datepicker__input",
    );
  }

  private getPopover(): HTMLElement | null {
    return this.querySelector<HTMLElement>(
      "[data-dp-popover], .bcx-datepicker__popover",
    );
  }

  private renderWeekdays() {
    const weekdaysEl = this.querySelector<HTMLElement>(
      "[data-dp-weekdays], .bcx-datepicker__weekdays",
    );
    if (!weekdaysEl) return;
    weekdaysEl.textContent = "";
    for (let w = 0; w < 7; w += 1) {
      const refDay = new Date(2024, 0, 7 + ((this.weekStart + w) % 7));
      const span = document.createElement("span");
      span.textContent = this.weekdayFmt.format(refDay);
      weekdaysEl.appendChild(span);
    }
  }

  private syncDisplay() {
    let isoVal = "";
    let textVal = this.placeholder;

    if (this.startIso) {
      const d1 = parseIso(this.startIso);
      if (d1) {
        if (this.mode === "range" && this.endIso) {
          const d2 = parseIso(this.endIso);
          if (d2) {
            isoVal = `${this.startIso} to ${this.endIso}`;
            textVal = `${this.dayFmt.format(d1)} – ${this.dayFmt.format(d2)}`;
          }
        } else {
          isoVal = this.startIso;
          textVal = this.dayFmt.format(d1);
        }
      }
    }

    const input = this.getInput();
    if (input) {
      input.value = isoVal;
      input.dispatchEvent(new Event("change", { bubbles: true }));
    }

    const display = this.getDisplay();
    if (display) {
      display.textContent = textVal;
      display.classList.toggle("is-placeholder", !isoVal);
    }

    const detail = {
      value: isoVal,
      start: this.startIso,
      end: this.endIso,
    };
    this.dispatchEvent(
      new CustomEvent("datechange", { bubbles: true, detail }),
    );
    this.dispatchEvent(
      new CustomEvent("shadcn:date-change", { bubbles: true, detail }),
    );
  }

  private renderMonth() {
    const monthEl = this.querySelector<HTMLElement>(
      "[data-dp-month], .bcx-datepicker__month",
    );
    const gridEl = this.querySelector<HTMLElement>(
      "[data-dp-grid], .bcx-datepicker__grid",
    );
    if (!gridEl) return;

    if (monthEl) {
      monthEl.textContent = this.monthFmt.format(
        new Date(this.viewYear, this.viewMonth, 1),
      );
    }
    gridEl.textContent = "";

    const firstDay = new Date(this.viewYear, this.viewMonth, 1).getDay();
    const offset = (firstDay - this.weekStart + 7) % 7;
    const daysInMonth = new Date(
      this.viewYear,
      this.viewMonth + 1,
      0,
    ).getDate();

    for (let i = 0; i < offset; i += 1) {
      gridEl.appendChild(document.createElement("span"));
    }

    for (let d = 1; d <= daysInMonth; d += 1) {
      const iso = toIso(this.viewYear, this.viewMonth, d);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sc-date-popover-day bcx-datepicker__day";
      btn.textContent = String(d);
      btn.dataset.iso = iso;
      btn.setAttribute("data-dp-day", iso);

      if (iso === this.todayIso) {
        btn.classList.add("is-today");
      }
      if (iso === this.startIso || iso === this.endIso) {
        btn.classList.add("is-selected");
        btn.setAttribute("aria-pressed", "true");
      } else if (
        this.mode === "range" &&
        this.startIso &&
        this.endIso &&
        iso > this.startIso &&
        iso < this.endIso
      ) {
        btn.classList.add("is-in-range");
      }

      if (
        (this.minIso && iso < this.minIso) ||
        (this.maxIso && iso > this.maxIso)
      ) {
        btn.disabled = true;
      }

      gridEl.appendChild(btn);
    }
  }

  open() {
    const popover = this.getPopover();
    const trigger = this.getTrigger();
    if (!popover) return;
    this.renderMonth();
    popover.hidden = false;
    trigger?.setAttribute("aria-expanded", "true");
  }

  close(restoreFocus = false) {
    const popover = this.getPopover();
    const trigger = this.getTrigger();
    if (!popover) return;
    popover.hidden = true;
    trigger?.setAttribute("aria-expanded", "false");
    if (restoreFocus) {
      trigger?.focus();
    }
  }

  private selectDay(chosen: string) {
    if (this.mode === "single") {
      this.startIso = chosen;
      this.endIso = "";
      this.syncDisplay();
      this.renderMonth();
      this.close(true);
      return;
    }

    if (!this.startIso || (this.startIso && this.endIso)) {
      this.startIso = chosen;
      this.endIso = "";
    } else if (chosen < this.startIso) {
      this.endIso = this.startIso;
      this.startIso = chosen;
    } else {
      this.endIso = chosen;
    }
    this.syncDisplay();
    this.renderMonth();
    if (this.startIso && this.endIso) {
      this.close(true);
    }
  }

  private handleClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    if (target.closest("[data-dp-trigger], .bcx-datepicker__trigger")) {
      const popover = this.getPopover();
      if (popover?.hidden) {
        this.open();
      } else {
        this.close(false);
      }
      return;
    }

    const navBtn = target.closest<HTMLElement>(
      "[data-dp-nav], .bcx-datepicker__nav-btn",
    );
    if (navBtn) {
      const dir = Number(
        navBtn.getAttribute("data-dp-nav") ?? navBtn.dataset.dir ?? 0,
      );
      this.viewMonth += dir;
      if (this.viewMonth < 0) {
        this.viewMonth = 11;
        this.viewYear -= 1;
      } else if (this.viewMonth > 11) {
        this.viewMonth = 0;
        this.viewYear += 1;
      }
      this.renderMonth();
      return;
    }

    const actionBtn = target.closest<HTMLElement>(
      "[data-dp-action], .bcx-datepicker__action",
    );
    if (actionBtn) {
      const action =
        actionBtn.getAttribute("data-dp-action") ?? actionBtn.dataset.action;
      if (action === "today") {
        const now = new Date();
        this.viewYear = now.getFullYear();
        this.viewMonth = now.getMonth();
        this.startIso = this.todayIso;
        this.endIso = "";
        this.syncDisplay();
        this.renderMonth();
      } else if (action === "clear") {
        this.startIso = "";
        this.endIso = "";
        this.syncDisplay();
        this.renderMonth();
      }
      return;
    }

    const dayBtn = target.closest<HTMLButtonElement>("[data-dp-day]");
    if (dayBtn && !dayBtn.disabled) {
      const iso = dayBtn.getAttribute("data-dp-day") ?? "";
      if (iso) {
        this.selectDay(iso);
      }
    }
  };

  private handleDocumentClick = (event: Event) => {
    const popover = this.getPopover();
    if (
      popover &&
      !popover.hidden &&
      event.target instanceof Node &&
      !this.contains(event.target)
    ) {
      this.close(false);
    }
  };

  private handleKeyDown = (event: KeyboardEvent) => {
    const popover = this.getPopover();
    if (event.key === "Escape" && popover && !popover.hidden) {
      event.preventDefault();
      this.close(true);
    }
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-date-popover")
) {
  customElements.define("sc-date-popover", ScDatePopoverElement);
}

export const datePopoverClasses = {
  root: "relative inline-flex flex-col gap-1.5 text-start",
  trigger:
    "inline-flex items-center gap-2 rounded-[var(--radius-md)] border border-input bg-background px-3 py-2 text-sm text-foreground",
  popover:
    "z-50 mt-1 w-72 rounded-[var(--radius-lg)] border border-border bg-popover p-3 text-popover-foreground shadow-[var(--popover-shadow)]",
  grid: "grid grid-cols-7 gap-1",
} as const;
