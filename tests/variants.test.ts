import { describe, expect, test } from "bun:test";
import { createVariants } from "../registry/lib/variants";

describe("createVariants", () => {
  const badge = createVariants({
    base: "inline-flex items-center px-2 py-0.5 text-xs font-medium",
    variants: {
      tone: {
        neutral: "bg-muted text-muted-foreground",
        danger: "bg-destructive text-destructive-foreground",
      },
      size: {
        sm: "px-1.5",
        lg: "px-3 text-sm",
      },
    },
    defaultVariants: {
      tone: "neutral",
      size: "sm",
    },
    compoundVariants: [{ tone: "danger", size: "lg", className: "font-bold" }],
  });

  test("applies default variants and resolves Tailwind conflicts via cn", () => {
    const out = badge();
    expect(out).toContain("bg-muted");
    expect(out).toContain("px-1.5");
    expect(out).not.toContain("px-2 ");
  });

  test("applies compound variants and caller className override", () => {
    const out = badge({ tone: "danger", size: "lg", className: "px-4" });
    expect(out).toContain("bg-destructive");
    expect(out).toContain("font-bold");
    expect(out).toContain("px-4");
    expect(out).not.toContain("px-3");
  });
});
