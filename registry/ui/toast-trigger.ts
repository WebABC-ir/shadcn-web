/**
 * `<sc-toast-trigger>` — Zero-React, zero-Lit declarative template toast launcher.
 * Clones its child `<template>` into an accessible `role="status"` toast region
 * on `[data-toast-trigger]` click (or immediately when `auto` is present),
 * auto-dismissing after `duration` ms or on `[data-toast-close]` click.
 */
import { BaseHTMLElement } from "../lib/element";
export class ScToastTriggerElement extends BaseHTMLElement {
  connectedCallback() {
    this.addEventListener("click", this.handleClick);
    if (this.hasAttribute("auto")) {
      this.show();
    }
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.handleClick);
  }

  show() {
    const tpl = this.querySelector<HTMLTemplateElement>("template");
    if (!tpl || !tpl.content.firstElementChild) return;

    const pos =
      this.getAttribute("position") ??
      tpl.getAttribute("data-position") ??
      "bottom-end";
    const durationRaw =
      this.getAttribute("duration") ??
      tpl.getAttribute("data-duration") ??
      "4500";
    const ms = Number.parseInt(durationRaw, 10);
    const regionClass = this.getAttribute("region-class") ?? "bcx-toast-region";
    const posClass = `${regionClass}--${pos}`;

    let region = document.querySelector<HTMLElement>(`.${posClass}`);
    if (!region) {
      region = document.createElement("div");
      region.className = `${regionClass} ${posClass}`;
      region.setAttribute("role", "status");
      region.setAttribute("aria-live", "polite");
      document.body.appendChild(region);
    }

    const node = tpl.content.firstElementChild.cloneNode(true) as HTMLElement;
    region.appendChild(node);

    const closeBtn = node.querySelector<HTMLElement>(
      "[data-toast-close], [data-bcx-toast-close]",
    );
    if (closeBtn) {
      closeBtn.addEventListener("click", () => node.remove());
    }
    if (Number.isFinite(ms) && ms > 0) {
      setTimeout(() => {
        if (node.parentNode) node.remove();
      }, ms);
    }
  }

  private handleClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const btn = target.closest<HTMLElement>(
      "[data-toast-trigger], [data-bcx-toast-trigger]",
    );
    if (btn && this.contains(btn)) {
      this.show();
    }
  };
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("sc-toast-trigger")
) {
  customElements.define("sc-toast-trigger", ScToastTriggerElement);
}

export const toastTriggerClasses = {
  root: "inline-block",
} as const;
