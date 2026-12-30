import { describe, expect, test } from "bun:test";
import fs from "node:fs";
import path from "node:path";
import { bottomNavPresets } from "../registry/ui/bottom-nav";
import { codeDiffPresets } from "../registry/ui/code-diff";
import { cookieConsentPresets } from "../registry/ui/cookie-consent";
import { jsonViewerPresets } from "../registry/ui/json-viewer";
import {
  normalizePhoneDigits,
  phoneInputPresets,
} from "../registry/ui/phone-input";
import { promptInputPresets } from "../registry/ui/prompt-input";

const ROOT = path.resolve(import.meta.dir, "..");

describe("v0.10.0 primitives behavior & logical CSS", () => {
  test("normalizePhoneDigits converts Persian and Arabic-Indic numerals to ASCII digits", () => {
    expect(normalizePhoneDigits("۰۹۱۲-۳۴۵-۶۷۸۹")).toBe("09123456789");
    expect(normalizePhoneDigits("٠٩١٢ ٣٤٥ ٦٧٨٩")).toBe("09123456789");
    expect(normalizePhoneDigits("+98 (912) 345-6789")).toBe("989123456789");
    expect(normalizePhoneDigits("abc")).toBe("");
  });

  test("all 6 v0.10.0 preset maps avoid physical left/right utilities", () => {
    const maps = [
      promptInputPresets,
      codeDiffPresets,
      phoneInputPresets,
      jsonViewerPresets,
      bottomNavPresets,
      cookieConsentPresets,
    ];
    for (const preset of maps) {
      for (const cls of Object.values(preset)) {
        expect(cls).not.toMatch(
          /\b(ml|mr|pl|pr|left|right|text-left|text-right|border-l|border-r)-/,
        );
      }
    }
  });

  test("built standalone CSS preserves descendant combinator spaces before pseudo-classes", () => {
    const cssPath = path.join(ROOT, "dist/css/shadcn-web.min.css");
    if (!fs.existsSync(cssPath)) return;
    const minCss = fs.readFileSync(cssPath, "utf8");
    expect(minCss).toContain("sc-prompt-input");
    expect(minCss).toContain("sc-code-diff");
    expect(minCss).toContain("sc-phone-input");
    expect(minCss).toContain("sc-json-viewer");
    expect(minCss).toContain("sc-bottom-nav");
    expect(minCss).toContain("sc-cookie-consent");
    expect(minCss).not.toMatch(/\.[a-z0-9_-]+:where\(/i);
  });
});
