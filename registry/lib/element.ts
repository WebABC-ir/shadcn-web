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

/**
 * Validate a media URL before assigning to `img.src` / `video.src`.
 * Permits `https:`, `http:`, `blob:`, relative paths (resolved against origin),
 * and raster `data:image/` URIs while rejecting `javascript:`, `vbscript:`,
 * `data:text/html`, and malformed URLs.
 */
export function sanitizeMediaUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  if (/^data:image\/(?:png|jpe?g|gif|webp|avif|bmp|x-icon);/i.test(trimmed)) {
    return trimmed;
  }
  try {
    const base =
      typeof window !== "undefined" && window.location?.origin
        ? window.location.origin
        : "https://example.invalid";
    const parsed = new URL(trimmed, base);
    if (
      parsed.protocol === "https:" ||
      parsed.protocol === "http:" ||
      parsed.protocol === "blob:"
    ) {
      return trimmed;
    }
  } catch {
    // Reject malformed URLs.
  }
  return "";
}
