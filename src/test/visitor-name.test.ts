import { describe, expect, it } from "vitest";

import { normalizeVisitorName } from "@/lib/visitor-name";

describe("visitor name-only check-in", () => {
  it("trims and accepts a visitor's name without any other details", () => {
    expect(normalizeVisitorName("  Bobur   Akh  ")).toBe("Bobur Akh");
  });

  it("rejects empty, one-character and over-60-character names", () => {
    expect(normalizeVisitorName("   ")).toBeNull();
    expect(normalizeVisitorName("A")).toBeNull();
    expect(normalizeVisitorName("A".repeat(61))).toBeNull();
  });
});
