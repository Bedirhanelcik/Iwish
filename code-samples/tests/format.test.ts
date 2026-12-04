import { describe, expect, it } from "vitest";
import { formatPrice, parsePrice } from "@/lib/format";

describe("parsePrice", () => {
  it.each([
    ["1.299,90 TL", 1299.9],
    ["1,299.90", 1299.9],
    ["$1299", 1299],
    ["249,99", 249.99],
    ["2.129,00 TL2.129,00TL", 2129],
    ["€ 15", 15],
    [42, 42],
  ])("parses %s", (raw, expected) => {
    expect(parsePrice(raw)).toBe(expected);
  });

  it("returns null for empty or non-numeric input", () => {
    expect(parsePrice(null)).toBeNull();
    expect(parsePrice(undefined)).toBeNull();
    expect(parsePrice("free")).toBeNull();
    expect(parsePrice(Number.NaN)).toBeNull();
  });
});

describe("formatPrice", () => {
  it("formats whole and fractional amounts", () => {
    expect(formatPrice(1099, "USD", "en")).toBe("$1,099");
    expect(formatPrice(19.5, "USD", "en")).toBe("$19.50");
  });
  it("is empty for missing amounts and tolerates bad currency codes", () => {
    expect(formatPrice(null, "USD")).toBe("");
    expect(formatPrice(10, "NOT-A-CODE")).toBe("10.00 NOT-A-CODE");
  });
});
