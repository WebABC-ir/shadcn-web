/**
 * shadcn-web Motion — Zero-React @Interior-style Light DOM micro-interactions.
 *
 * Custom elements (guarded with customElements.get for multi-plugin safety):
 * - <ui-copy-button>    Width-locked Copy -> Checkmark morph, 2s revert
 * - <ui-loading-button> Width-locked idle -> loading -> success/error morph
 * - <ui-hold-confirm>   Hold-to-confirm progress fill guard rail
 * - <ui-progress-bar>   Indeterminate -> determinate progress handover
 * - <ui-task-steps>     Live step narration for async operations
 *
 * Helpers:
 * - attachSlidingTabs(tabList) — Shared FLIP active indicator (LTR & RTL safe)
 * - flashValue(el)             — Re-triggerable highlight flash on value change
 */
import { BaseHTMLElement } from "../lib/element";

import { ScTaskStepsElement, type ScTaskStepItem } from "../ui/task-steps";

export type TaskStepItem = ScTaskStepItem;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches
  );
}

async function copyString(text: string): Promise<void> {
  if (
    navigator.clipboard &&
    typeof navigator.clipboard.writeText === "function"
  ) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  document.execCommand("copy");
  document.body.removeChild(ta);
}

export function flashValue(el: HTMLElement | null): void {
  if (!el || prefersReducedMotion()) return;
  el.classList.remove("is-value-flash");
  void el.offsetWidth;
  el.classList.add("is-value-flash");
}

export function attachSlidingTabs(tabList: HTMLElement): () => void {
  tabList.setAttribute("data-motion-tabs", "");
  tabList.dataset.motionTabsBound = "1";
  let indicator = tabList.querySelector<HTMLElement>(
    ":scope > .ui-tab-indicator",
  );
  if (!indicator) {
    indicator = document.createElement("span");
    indicator.className = "ui-tab-indicator";
    indicator.setAttribute("aria-hidden", "true");
    tabList.prepend(indicator);
  }

  const update = () => {
    const active = tabList.querySelector<HTMLElement>(
      ':scope > [data-selected], :scope > [aria-selected="true"], :scope > .is-active',
    );
    if (!active || !indicator) {
      tabList.style.setProperty("--ui-ind-o", "0");
      return;
    }
    const listRect = tabList.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();
    const isRtl = getComputedStyle(tabList).direction === "rtl";
    const x = isRtl
      ? activeRect.right - listRect.right
      : activeRect.left - listRect.left;
    tabList.style.setProperty("--ui-ind-x", `${Math.round(x)}px`);
    tabList.style.setProperty(
      "--ui-ind-w",
      `${Math.round(activeRect.width)}px`,
    );
    tabList.style.setProperty("--ui-ind-o", "1");
  };

  const rafUpdate = () => window.requestAnimationFrame(update);

  const mo = new MutationObserver(rafUpdate);
  mo.observe(tabList, {
    subtree: true,
    attributes: true,
    attributeFilter: ["data-selected", "aria-selected", "class"],
  });

  const ro =
    typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(rafUpdate)
      : null;
  ro?.observe(tabList);

  tabList.addEventListener("click", rafUpdate);
  rafUpdate();

  return () => {
    mo.disconnect();
    ro?.disconnect();
    tabList.removeEventListener("click", rafUpdate);
    delete tabList.dataset.motionTabsBound;
    indicator?.remove();
  };
}

class UiCopyButton extends BaseHTMLElement {
  private revertTimer: number | undefined;
  private idleLabel = "";
  public getCopyText?: () => string;

  connectedCallback(): void {
    if (!this.hasAttribute("role")) this.setAttribute("role", "button");
    if (!this.hasAttribute("tabindex")) this.setAttribute("tabindex", "0");
    this.idleLabel =
      this.getAttribute("label") || this.textContent?.trim() || "Copy";
    this.addEventListener("click", this.onTrigger);
    this.addEventListener("keydown", this.onKeyDown);
  }

  disconnectedCallback(): void {
    this.removeEventListener("click", this.onTrigger);
    this.removeEventListener("keydown", this.onKeyDown);
    window.clearTimeout(this.revertTimer);
  }

  private onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      this.onTrigger();
    }
  };

  private onTrigger = () => {
    const text = this.getCopyText
      ? this.getCopyText()
      : this.getAttribute("data-copy") || "";
    if (!text) return;

    const rect = this.getBoundingClientRect();
    if (rect.width > 0) {
      this.style.minInlineSize = `${Math.ceil(rect.width)}px`;
    }

    void copyString(text).then(() => {
      const copiedLabel = this.getAttribute("copied-label") || "Copied";
      this.setAttribute("data-state", "copied");
      this.textContent = `✓ ${copiedLabel}`;
      this.dispatchEvent(
        new CustomEvent("ui:copied", { bubbles: true, detail: { text } }),
      );

      window.clearTimeout(this.revertTimer);
      this.revertTimer = window.setTimeout(() => {
        this.removeAttribute("data-state");
        this.textContent = this.idleLabel;
        this.style.minInlineSize = "";
      }, 2000);
    });
  };
}

class UiLoadingButton extends BaseHTMLElement {
  private idleText = "";
  private revertTimer: number | undefined;

  static get observedAttributes(): string[] {
    return ["state"];
  }

  connectedCallback(): void {
    if (!this.hasAttribute("role")) this.setAttribute("role", "button");
    if (!this.hasAttribute("tabindex")) this.setAttribute("tabindex", "0");
    if (!this.idleText) {
      this.idleText =
        this.getAttribute("label") || this.textContent?.trim() || "";
    }
    this.syncState();
  }

  disconnectedCallback(): void {
    window.clearTimeout(this.revertTimer);
  }

  attributeChangedCallback(): void {
    this.syncState();
  }

  public setState(
    state: "idle" | "loading" | "success" | "error",
    label?: string,
  ): void {
    if (label) this.setAttribute(`${state}-label`, label);
    if (state === "idle") this.removeAttribute("state");
    else this.setAttribute("state", state);
  }

  private syncState(): void {
    const state = this.getAttribute("state") || "idle";
    window.clearTimeout(this.revertTimer);

    if (state === "loading") {
      const rect = this.getBoundingClientRect();
      if (rect.width > 0)
        this.style.minInlineSize = `${Math.ceil(rect.width)}px`;
      this.setAttribute("data-state", "loading");
      this.setAttribute("aria-busy", "true");
      const spin = document.createElement("span");
      spin.className = "ui-motion-spinner";
      spin.setAttribute("aria-hidden", "true");
      const txt = document.createTextNode(
        this.getAttribute("loading-label") || "Saving…",
      );
      this.replaceChildren(spin, txt);
    } else if (state === "success") {
      this.setAttribute("data-state", "success");
      this.removeAttribute("aria-busy");
      this.textContent = `✓ ${this.getAttribute("success-label") || "Saved"}`;
      this.revertTimer = window.setTimeout(() => this.setState("idle"), 1600);
    } else if (state === "error") {
      this.setAttribute("data-state", "error");
      this.removeAttribute("aria-busy");
      this.textContent = this.getAttribute("error-label") || "Failed";
      this.revertTimer = window.setTimeout(() => this.setState("idle"), 2000);
    } else {
      this.removeAttribute("data-state");
      this.removeAttribute("aria-busy");
      if (this.idleText) this.textContent = this.idleText;
      this.style.minInlineSize = "";
    }
  }
}

class UiHoldConfirm extends BaseHTMLElement {
  private rafId = 0;
  private startTime = 0;
  private holding = false;

  connectedCallback(): void {
    if (!this.hasAttribute("role")) this.setAttribute("role", "button");
    if (!this.hasAttribute("tabindex")) this.setAttribute("tabindex", "0");
    this.addEventListener("pointerdown", this.startHold);
    this.addEventListener("pointerup", this.cancelHold);
    this.addEventListener("pointerleave", this.cancelHold);
    this.addEventListener("pointercancel", this.cancelHold);
    this.addEventListener("keydown", this.onKeyDown);
    this.addEventListener("keyup", this.cancelHold);
    this.addEventListener("blur", this.cancelHold);
  }

  disconnectedCallback(): void {
    this.cancelHold();
    this.removeEventListener("pointerdown", this.startHold);
    this.removeEventListener("pointerup", this.cancelHold);
    this.removeEventListener("pointerleave", this.cancelHold);
    this.removeEventListener("pointercancel", this.cancelHold);
    this.removeEventListener("keydown", this.onKeyDown);
    this.removeEventListener("keyup", this.cancelHold);
    this.removeEventListener("blur", this.cancelHold);
  }

  private onKeyDown = (e: KeyboardEvent) => {
    if ((e.key === "Enter" || e.key === " ") && !this.holding) {
      e.preventDefault();
      this.startHold();
    }
  };

  private startHold = () => {
    if (this.hasAttribute("disabled") || this.holding) return;
    this.holding = true;
    this.startTime = performance.now();
    const duration = Math.max(
      300,
      Number(this.getAttribute("duration")) || 900,
    );

    const tick = (now: number) => {
      if (!this.holding) return;
      const progress = Math.min(1, (now - this.startTime) / duration);
      this.style.setProperty("--ui-hold-progress", progress.toFixed(3));
      if (progress >= 1) {
        this.holding = false;
        this.style.setProperty("--ui-hold-progress", "0");
        this.dispatchEvent(new CustomEvent("ui:confirmed", { bubbles: true }));
        return;
      }
      this.rafId = window.requestAnimationFrame(tick);
    };
    this.rafId = window.requestAnimationFrame(tick);
  };

  private cancelHold = () => {
    this.holding = false;
    window.cancelAnimationFrame(this.rafId);
    this.style.setProperty("--ui-hold-progress", "0");
  };
}

class UiProgressBar extends BaseHTMLElement {
  private fill: HTMLSpanElement | null = null;

  static get observedAttributes(): string[] {
    return ["value", "mode"];
  }

  connectedCallback(): void {
    this.setAttribute("role", "progressbar");
    this.setAttribute("aria-valuemin", "0");
    this.setAttribute("aria-valuemax", "100");
    if (!this.fill) {
      this.fill = document.createElement("span");
      this.fill.className = "ui-progress-fill";
      this.appendChild(this.fill);
    }
    this.sync();
  }

  attributeChangedCallback(): void {
    this.sync();
  }

  private sync(): void {
    if (this.getAttribute("mode") === "indeterminate") {
      this.removeAttribute("aria-valuenow");
      return;
    }
    const val = Math.max(
      0,
      Math.min(100, Number(this.getAttribute("value")) || 0),
    );
    this.setAttribute("aria-valuenow", String(Math.round(val)));
    this.style.setProperty("--ui-progress", String(val / 100));
  }
}

class UiTaskSteps extends ScTaskStepsElement {}

export function initDeclarativeMotion(root: ParentNode = document): void {
  if (typeof document === "undefined") return;
  root
    .querySelectorAll<HTMLElement>(
      "[data-motion-tabs]:not([data-motion-tabs-bound])",
    )
    .forEach((el) => {
      attachSlidingTabs(el);
    });
}

let confirmDelegationBound = false;

/**
 * Progressive non-blocking 2-step confirm guard for destructive buttons/links
 * marked with `data-hold-confirm` (replaces blocking `window.confirm()`).
 */
export function initConfirmDelegation(): void {
  if (typeof document === "undefined" || confirmDelegationBound) return;
  confirmDelegationBound = true;

  const timers = new WeakMap<HTMLElement, number>();
  const labels = new WeakMap<HTMLElement, string>();

  const disarm = (el: HTMLElement) => {
    const t = timers.get(el);
    if (t) window.clearTimeout(t);
    timers.delete(el);
    el.removeAttribute("data-confirm-armed");
    const orig = labels.get(el);
    if (orig !== undefined) {
      el.textContent = orig;
      labels.delete(el);
    }
    el.style.minInlineSize = "";
  };

  document.addEventListener(
    "click",
    (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-hold-confirm]",
      );
      if (!target) return;
      if (target.hasAttribute("data-confirm-armed")) {
        disarm(target);
        return;
      }
      e.preventDefault();
      e.stopImmediatePropagation();
      const rect = target.getBoundingClientRect();
      if (rect.width > 0)
        target.style.minInlineSize = `${Math.ceil(rect.width)}px`;
      labels.set(target, target.textContent || "");
      target.setAttribute("data-confirm-armed", "1");
      target.textContent =
        target.getAttribute("data-hold-confirm-label") ||
        "Click again to confirm";
      const timer = window.setTimeout(() => disarm(target), 3500);
      timers.set(target, timer);
    },
    true,
  );
}

export function registerShadcnMotion(): void {
  if (typeof customElements === "undefined") return;
  if (!customElements.get("ui-copy-button"))
    customElements.define("ui-copy-button", UiCopyButton);
  if (!customElements.get("ui-loading-button"))
    customElements.define("ui-loading-button", UiLoadingButton);
  if (!customElements.get("ui-hold-confirm"))
    customElements.define("ui-hold-confirm", UiHoldConfirm);
  if (!customElements.get("ui-progress-bar"))
    customElements.define("ui-progress-bar", UiProgressBar);
  if (!customElements.get("ui-task-steps"))
    customElements.define("ui-task-steps", UiTaskSteps);

  if (typeof document !== "undefined") {
    initConfirmDelegation();
    if (document.readyState === "loading") {
      document.addEventListener(
        "DOMContentLoaded",
        () => initDeclarativeMotion(),
        { once: true },
      );
    } else {
      initDeclarativeMotion();
    }
  }
}

registerShadcnMotion();
