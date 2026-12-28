import { describe, expect, test } from "bun:test";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dir, "..");

describe("registry manifest and built index", () => {
  test("every file declared in registry.json exists on disk", () => {
    const manifest = JSON.parse(
      fs.readFileSync(path.join(root, "registry.json"), "utf8"),
    ) as { items: Array<{ files: Array<{ path: string }> }> };

    expect(Array.isArray(manifest.items)).toBe(true);
    for (const item of manifest.items) {
      for (const file of item.files) {
        expect(fs.existsSync(path.join(root, file.path))).toBe(true);
      }
    }
  });

  test("public/r/index.json contains all 146 items and 142 UI components", () => {
    const indexPath = path.join(root, "public", "r", "index.json");
    expect(fs.existsSync(indexPath)).toBe(true);

    const index = JSON.parse(fs.readFileSync(indexPath, "utf8")) as {
      name: string;
      items: Array<{ name: string; type: string; files: string[] }>;
    };

    expect(index.name).toBe("shadcn-web");
    expect(index.items.length).toBe(146);

    const uiNames = index.items
      .filter((item) => item.type === "registry:ui")
      .map((item) => item.name);

    const diskUi = fs.readdirSync(path.join(root, "registry", "ui")).filter((f) => f.endsWith(".ts")).map((f) => f.replace(/\.ts$/, "")).sort();
    expect(uiNames.length).toBe(142);
    expect([...uiNames].sort()).toEqual(diskUi);
  });
});
