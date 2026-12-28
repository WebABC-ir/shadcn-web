import { describe, expect, test } from "bun:test";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dir, "..");

describe("domain category modularity", () => {
  test("catalog.json covers 100% of registry/ui/*.ts without orphans or duplicates", () => {
    const uiFiles = fs
      .readdirSync(path.join(ROOT, "registry/ui"))
      .filter((f) => f.endsWith(".ts"))
      .map((f) => f.replace(/\.ts$/, ""))
      .sort();

    const catalog = JSON.parse(
      fs.readFileSync(
        path.join(ROOT, "registry/categories/catalog.json"),
        "utf8",
      ),
    );
    const categories = catalog.categories as Record<
      string,
      { label: string; description: string; components: string[] }
    >;

    const seen = new Set<string>();
    for (const [slug, meta] of Object.entries(categories)) {
      expect(meta.label.length).toBeGreaterThan(0);
      expect(meta.components.length).toBeGreaterThan(0);
      expect(
        fs.existsSync(path.join(ROOT, "registry/categories", `${slug}.ts`)),
      ).toBe(true);
      for (const comp of meta.components) {
        expect(seen.has(comp)).toBe(false);
        seen.add(comp);
      }
    }

    expect([...seen].sort()).toEqual(uiFiles);
  });

  test("package.json exports all category subpaths and public/r/categories.json exists", () => {
    const pkg = JSON.parse(
      fs.readFileSync(path.join(ROOT, "package.json"), "utf8"),
    );
    for (const subpath of [
      ".",
      "./categories",
      "./core",
      "./forms",
      "./ecommerce",
      "./interactive",
      "./navigation",
      "./data",
      "./media",
      "./motion",
      "./motion.css",
      "./ui/*",
    ]) {
      expect(pkg.exports[subpath]).toBeDefined();
    }

    const built = JSON.parse(
      fs.readFileSync(path.join(ROOT, "public/r/categories.json"), "utf8"),
    );
    const total = Object.values(
      built.categories as Record<string, { components: string[] }>,
    ).reduce((sum, meta) => sum + meta.components.length, 0);
    expect(total).toBe(161);
    expect(Object.keys(built.categories)).toEqual([
      "core",
      "forms",
      "ecommerce",
      "interactive",
      "navigation",
      "data",
      "media",
    ]);
  });
  test("all 8 category barrels are SSR-safe in non-DOM runtimes", async () => {
    for (const cat of [
      "core",
      "forms",
      "ecommerce",
      "interactive",
      "navigation",
      "data",
      "media",
      "motion",
    ]) {
      const mod = await import(
        path.join(ROOT, "registry/categories", `${cat}.ts`)
      );
      expect(Object.keys(mod).length).toBeGreaterThan(0);
    }
  });
});
