import { describe, it, expect } from "vitest";
import {
  BRAND_NAME,
  BOOKING_STATUS,
  PAYMENT_STATUS,
  REFUND_STATUS,
  SESSION_STATUS,
  EXPERIENCE_STATUS,
  SUPPORTED_CITIES,
  ENQUIRY_TYPES,
  getAvailabilityLabel,
} from "@/config/constants";

describe("constants", () => {
  it("has correct brand name", () => {
    expect(BRAND_NAME).toBe("Clazy");
  });

  it("has all booking statuses", () => {
    expect(Object.keys(BOOKING_STATUS)).toHaveLength(6);
    expect(BOOKING_STATUS.PENDING_PAYMENT).toBe("PENDING_PAYMENT");
    expect(BOOKING_STATUS.CONFIRMED).toBe("CONFIRMED");
  });

  it("has all payment statuses", () => {
    expect(Object.keys(PAYMENT_STATUS)).toHaveLength(7);
  });

  it("has all refund statuses", () => {
    expect(Object.keys(REFUND_STATUS)).toHaveLength(5);
  });

  it("has all session statuses", () => {
    expect(Object.keys(SESSION_STATUS)).toHaveLength(7);
  });

  it("has all experience statuses", () => {
    expect(Object.keys(EXPERIENCE_STATUS)).toHaveLength(3);
  });

  it("lists supported cities", () => {
    expect(SUPPORTED_CITIES).toContain("Haridwar");
    expect(SUPPORTED_CITIES).toContain("Dehradun");
    expect(SUPPORTED_CITIES).toContain("Rishikesh");
  });

  it("lists enquiry types", () => {
    expect(ENQUIRY_TYPES).toContain("Birthday Party");
    expect(ENQUIRY_TYPES).toContain("Corporate Event");
    expect(ENQUIRY_TYPES.length).toBeGreaterThanOrEqual(7);
  });
});

describe("getAvailabilityLabel", () => {
  it("returns Sold Out when no seats available", () => {
    expect(getAvailabilityLabel(0, 20)).toBe("Sold Out");
  });

  it("returns Filling Fast when few seats remain", () => {
    expect(getAvailabilityLabel(3, 20)).toBe("Filling Fast"); // 15%
    expect(getAvailabilityLabel(4, 20)).toBe("Filling Fast"); // 20%
  });

  it("returns Available when plenty of seats", () => {
    expect(getAvailabilityLabel(15, 20)).toBe("Available"); // 75%
    expect(getAvailabilityLabel(5, 20)).toBe("Available"); // 25%
  });
});
