import { describe, expect, it } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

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
});
