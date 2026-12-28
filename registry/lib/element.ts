/**
 * SSR-safe HTMLElement base class for zero-React Light DOM Web Components.
 * Resolves to native `HTMLElement` in browsers and a lightweight no-op class
 * in Node, Bun, Astro, or Worker SSR runtimes so category barrels can be
 * imported safely on the server without throwing `ReferenceError: HTMLElement is not defined`.
 */
export const BaseHTMLElement: typeof HTMLElement =
  typeof HTMLElement !== "undefined"
    ? HTMLElement
    : (class {} as unknown as typeof HTMLElement);
