import { describe, it, expect } from "vitest";
import {
  formatAmount,
  toPaise,
  generateBookingRef,
  generateAccessToken,
  sanitizeForCsv,
  slugify,
} from "@/lib/utils";

describe("formatAmount", () => {
  it("formats paise to rupee string", () => {
    expect(formatAmount(34900)).toBe("₹349");
    expect(formatAmount(100)).toBe("₹1");
    expect(formatAmount(0)).toBe("₹0");
    expect(formatAmount(99999)).toBe("₹999.99");
  });
});

describe("toPaise", () => {
  it("converts rupees to paise", () => {
    expect(toPaise(349)).toBe(34900);
    expect(toPaise(1)).toBe(100);
    expect(toPaise(0)).toBe(0);
    expect(toPaise(99.99)).toBe(9999);
  });

  it("handles floating point correctly", () => {
    // 2.1 * 100 = 210.00000000000003 in JS — toPaise should round
    expect(toPaise(2.1)).toBe(210);
  });
});

describe("generateBookingRef", () => {
  it("generates ref in CLZ-XXXXXX format", () => {
    const ref = generateBookingRef();
    expect(ref).toMatch(/^CLZ-[A-Z2-9]{6}$/);
  });

  it("generates unique refs", () => {
    const refs = new Set(Array.from({ length: 100 }, () => generateBookingRef()));
    expect(refs.size).toBe(100);
  });
});

describe("generateAccessToken", () => {
  it("generates 64-char hex string", () => {
    const token = generateAccessToken();
    expect(token).toMatch(/^[0-9a-f]{64}$/);
  });

  it("generates unique tokens", () => {
    const tokens = new Set(Array.from({ length: 100 }, () => generateAccessToken()));
    expect(tokens.size).toBe(100);
  });
});

describe("sanitizeForCsv", () => {
  it("prefixes dangerous characters", () => {
    expect(sanitizeForCsv("=cmd()")).toBe("'=cmd()");
    expect(sanitizeForCsv("+1234")).toBe("'+1234");
    expect(sanitizeForCsv("-1234")).toBe("'-1234");
    expect(sanitizeForCsv("@import")).toBe("'@import");
  });

  it("leaves safe strings unchanged", () => {
    expect(sanitizeForCsv("hello")).toBe("hello");
    expect(sanitizeForCsv("John Doe")).toBe("John Doe");
    expect(sanitizeForCsv("349.00")).toBe("349.00");
  });
});

describe("slugify", () => {
  it("creates URL-safe slugs", () => {
    expect(slugify("Clay Painting Workshop")).toBe("clay-painting-workshop");
    expect(slugify("  Extra   Spaces  ")).toBe("extra-spaces");
    expect(slugify("Special!@#Characters")).toBe("specialcharacters");
  });
});
