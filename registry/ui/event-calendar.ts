/**
 * `<sc-event-calendar>` — Zero-React Light DOM interactive monthly calendar with events.
 * Supports SSR-hydrated initial month grid, prev/next month navigation (`[data-cal-prev]`,
 * `[data-cal-next]`), day selection with `aria-pressed`, event markers & list display
 * (`[data-cal-events]`), and `dateselect` CustomEvent.
 */
import { BaseHTMLElement } from "../lib/element";
interface CalendarEventItem {
  title?: string;
  url?: string;
}

const DEFAULT_MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export class ScEventCalendarElement extends BaseHTMLElement {
  connectedCallback() {
    this.addEventListener("click", this.handleClick);
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.handleClick);
  }

  private getEventMap(): Record<string, CalendarEventItem[]> {
    const raw =
      this.getAttribute("events") ?? this.getAttribute("data-events") ?? "{}";
    try {
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }

  private formatMonthLabel(year: number, month: number): string {
    const locale =
      this.getAttribute("locale") ?? this.getAttribute("data-locale");
    if (locale) {
      try {
        return new Intl.DateTimeFormat(locale, {
          month: "long",
          year: "numeric",
        }).format(new Date(year, month - 1, 1));
      } catch {
        // Fallback below.
      }
    }
    return `${DEFAULT_MONTHS[month - 1] ?? ""} ${year}`;
  }

  renderMonth(year: number, month: number) {
    this.setAttribute("data-year", String(year));
    this.setAttribute("data-month", String(month));

    const label = this.querySelector<HTMLElement>(
      "[data-cal-label], [data-bcx-cal-label]",
    );
    if (label) {
      label.textContent = this.formatMonthLabel(year, month);
    }

    const weekStart =
      Number.parseInt(
        this.getAttribute("week-start") ??
          this.getAttribute("data-week-start") ??
          "0",
        10,
      ) === 1
        ? 1
        : 0;
    const today =
      this.getAttribute("today") ?? this.getAttribute("data-today") ?? "";
    const evMap = this.getEventMap();

    const firstDow = new Date(year, month - 1, 1).getDay();
    const daysInMonth = new Date(year, month, 0).getDate();
    const offset = (firstDow - weekStart + 7) % 7;

    const daysEl = this.querySelector<HTMLElement>(
      "[data-cal-days], [data-bcx-cal-days]",
    );
    if (!daysEl) return;

    const frag = document.createDocumentFragment();
    for (let i = 0; i < offset; i += 1) {
      const empty = document.createElement("span");
      empty.className = "sc-event-calendar-empty bcx-cal__empty";
      empty.setAttribute("aria-hidden", "true");
      frag.appendChild(empty);
    }

    for (let d = 1; d <= daysInMonth; d += 1) {
      const iso = `${year}-${String(month).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      const hasEvents = Array.isArray(evMap[iso]) && evMap[iso].length > 0;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `sc-event-calendar-day bcx-cal__day${iso === today ? " is-today" : ""}${hasEvents ? " has-event" : ""}`;
      btn.setAttribute("data-cal-day", "");
      btn.setAttribute("data-date", iso);
      btn.setAttribute("aria-pressed", "false");

      const num = document.createElement("span");
      num.textContent = String(d);
      btn.appendChild(num);

      if (hasEvents) {
        const dot = document.createElement("span");
        dot.className = "sc-event-calendar-dot bcx-cal__dot";
        dot.setAttribute("aria-hidden", "true");
        btn.appendChild(dot);
      }
      frag.appendChild(btn);
    }

    daysEl.replaceChildren(frag);
  }

  private handleClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const nav = target.closest(
      "[data-cal-prev], [data-cal-next], [data-bcx-cal-prev], [data-bcx-cal-next]",
    );
    if (nav) {
      if (
        this.hasAttribute("readonly") ||
        this.getAttribute("data-bcx-calendar") === "0"
      ) {
        return;
      }
      let year = Number.parseInt(
        this.getAttribute("data-year") ??
          this.getAttribute("year") ??
          String(new Date().getFullYear()),
        10,
      );
      let month = Number.parseInt(
        this.getAttribute("data-month") ??
          this.getAttribute("month") ??
          String(new Date().getMonth() + 1),
        10,
      );
      if (
        nav.hasAttribute("data-cal-prev") ||
        nav.hasAttribute("data-bcx-cal-prev")
      ) {
        month -= 1;
        if (month < 1) {
          month = 12;
          year -= 1;
        }
      } else {
        month += 1;
        if (month > 12) {
          month = 1;
          year += 1;
        }
      }
      this.renderMonth(year, month);
      return;
    }

    const dayBtn = target.closest<HTMLButtonElement>(
      "[data-cal-day], .bcx-cal__day",
    );
    if (!dayBtn) return;
    if (
      this.hasAttribute("readonly") ||
      this.getAttribute("data-bcx-calendar") === "0"
    ) {
      return;
    }

    for (const btn of this.querySelectorAll<HTMLElement>(
      '[data-cal-day][aria-pressed="true"], .bcx-cal__day[aria-pressed="true"]',
    )) {
      btn.setAttribute("aria-pressed", "false");
    }
    dayBtn.setAttribute("aria-pressed", "true");

    const iso = dayBtn.getAttribute("data-date") ?? "";
    const evMap = this.getEventMap();
    const list = evMap[iso] ?? [];

    const evBox = this.querySelector<HTMLElement>(
      "[data-cal-events], [data-bcx-cal-events]",
    );
    if (evBox) {
      if (list.length === 0) {
        evBox.hidden = true;
        evBox.replaceChildren();
      } else {
        const nodes = list.map((ev) => {
          let safeHref = "";
          if (ev.url) {
            try {
              const parsed = new URL(ev.url, window.location.origin);
              if (parsed.protocol === "https:" || parsed.protocol === "http:") {
                safeHref = parsed.href;
              }
            } catch {
              // Ignore malformed or disallowed URLs.
            }
          }
          const el = safeHref
            ? document.createElement("a")
            : document.createElement("span");
          el.className = "sc-event-calendar-link bcx-cal__event-link";
          if (safeHref && el instanceof HTMLAnchorElement) {
            el.href = safeHref;
          }
          el.textContent = `${iso} — ${ev.title ?? ""}`;
          return el;
        });
        evBox.replaceChildren(...nodes);
        evBox.hidden = false;
      }
    }

    this.dispatchEvent(
      new CustomEvent("dateselect", {
        bubbles: true,
        detail: { date: iso, events: list },
      }),
    );
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-event-calendar")
) {
  customElements.define("sc-event-calendar", ScEventCalendarElement);
}

export const eventCalendarClasses = {
  root: "flex flex-col gap-3 rounded-[var(--radius-lg)] border border-border bg-card p-4 text-start text-card-foreground",
  head: "flex items-center justify-between gap-2",
  grid: "grid grid-cols-7 gap-1",
  day: "inline-flex flex-col items-center justify-center rounded-[var(--radius-md)] p-1.5 text-sm hover:bg-accent aria-pressed:bg-primary aria-pressed:text-primary-foreground",
} as const;
