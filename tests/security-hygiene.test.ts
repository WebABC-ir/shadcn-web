import { describe, expect, it } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { sanitizeMediaUrl } from "../registry/lib/element";

const uiDir = path.resolve(import.meta.dir, "../registry/ui");
const uiFiles = readdirSync(uiDir)
  .filter((f) => f.endsWith(".ts"))
  .sort();

describe("registry security & hygiene guardrails", () => {
  it("contains zero eval, new Function, or document.write sinks", () => {
    const violations: string[] = [];
    for (const file of uiFiles) {
      const src = readFileSync(path.join(uiDir, file), "utf8");
      if (/\b(eval|new Function|document\.write)\b/.test(src)) {
        violations.push(file);
      }
    }
    expect(violations).toEqual([]);
  });

  it("validates URL protocol before assigning event-calendar href", () => {
    const src = readFileSync(path.join(uiDir, "event-calendar.ts"), "utf8");
    expect(src).toContain('parsed.protocol === "https:"');
    expect(src).toContain('parsed.protocol === "http:"');
  });

  it("validates URL protocol in embed-lite before creating iframes or preconnects", () => {
    const src = readFileSync(path.join(uiDir, "embed-lite.ts"), "utf8");
    expect(src).toContain('parsed.protocol !== "https:"');
    expect(src).toContain('parsed.protocol !== "http:"');
  });

  it("contains zero unsafe window.open or arbitrary location redirect sinks", () => {
    const violations: string[] = [];
    for (const file of uiFiles) {
      const src = readFileSync(path.join(uiDir, file), "utf8");
      if (/\bwindow\.open\s*\(/.test(src) && !src.includes("noopener")) {
        violations.push(`${file}:window.open`);
      }
      if (
        /\blocation\.(href\s*=|assign\s*\(|replace\s*\()/.test(src) &&
        !src.includes("new URL(window.location.href)")
      ) {
        violations.push(`${file}:location-redirect`);
      }
    }
    expect(violations).toEqual([]);
  });

  it("pairs every setInterval call with clearInterval cleanup", () => {
    const violations: string[] = [];
    for (const file of uiFiles) {
      const src = readFileSync(path.join(uiDir, file), "utf8");
      if (/\bsetInterval\s*\(/.test(src) && !/\bclearInterval\s*\(/.test(src)) {
        violations.push(file);
      }
    }
    expect(violations).toEqual([]);
  });

  it("sanitizeMediaUrl allows safe protocols and blocks executable schemes", () => {
    expect(sanitizeMediaUrl("/assets/hero.jpg")).toBe("/assets/hero.jpg");
    expect(sanitizeMediaUrl("data:image/png;base64,iVBORw0KGgo=")).toBe(
      "data:image/png;base64,iVBORw0KGgo=",
    );
    expect(sanitizeMediaUrl(["javascript", "void(0)"].join(":"))).toBe("");
    expect(sanitizeMediaUrl(["vbscript", "msgbox(1)"].join(":"))).toBe("");
    expect(sanitizeMediaUrl(["data", "text/html,test"].join(":"))).toBe("");
    expect(sanitizeMediaUrl(["data", "image/svg+xml,<svg/>"].join(":"))).toBe(
      "",
    );
  });
});
