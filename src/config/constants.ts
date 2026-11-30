/**
 * Application-wide constants.
 * Business rules that may become configurable via admin settings later.
 */

// --- Brand ---
export const BRAND_NAME = "Clazy";
export const BRAND_TAGLINE = "Little moments. Colourful memories.";
export const BRAND_DESCRIPTION =
  "Discover creative experiences, meet new people and make something beautiful with your own hands.";
export const INSTAGRAM_HANDLE = "@__clazy__";
export const INSTAGRAM_URL = "https://www.instagram.com/__clazy__?knvt=bjRrOXZ0a2ljeTM5";

// --- Booking ---
export const DEFAULT_RESERVATION_DURATION_MINUTES = 10;
export const DEFAULT_MIN_SEATS_PER_BOOKING = 1;
export const DEFAULT_MAX_SEATS_PER_BOOKING = 10;
export const FILLING_FAST_THRESHOLD_PERCENT = 20; // Show "Filling Fast" when ≤20% seats remain

// --- Currency ---
export const CURRENCY = "INR";
export const CURRENCY_SYMBOL = "₹";
export const CURRENCY_SUBUNIT = 100; // 1 INR = 100 paise

// --- Timezone ---
export const DISPLAY_TIMEZONE = "Asia/Kolkata";

// --- Booking Reference ---
export const BOOKING_REF_PREFIX = "CLZ";

// --- Booking Statuses ---
export const BOOKING_STATUS = {
  PENDING_PAYMENT: "PENDING_PAYMENT",
  CONFIRMED: "CONFIRMED",
  EXPIRED: "EXPIRED",
  CANCELLED: "CANCELLED",
  COMPLETED: "COMPLETED",
  REVIEW_REQUIRED: "REVIEW_REQUIRED",
} as const;

export type BookingStatus = (typeof BOOKING_STATUS)[keyof typeof BOOKING_STATUS];

// --- Payment Statuses ---
export const PAYMENT_STATUS = {
  CREATED: "CREATED",
  AUTHORIZED: "AUTHORIZED",
  CAPTURED: "CAPTURED",
  FAILED: "FAILED",
  REFUND_INITIATED: "REFUND_INITIATED",
  REFUNDED: "REFUNDED",
  PARTIALLY_REFUNDED: "PARTIALLY_REFUNDED",
} as const;

export type PaymentStatus = (typeof PAYMENT_STATUS)[keyof typeof PAYMENT_STATUS];

// --- Refund Statuses ---
export const REFUND_STATUS = {
  REQUESTED: "REQUESTED",
  PROCESSING: "PROCESSING",
  PROCESSED: "PROCESSED",
  FAILED: "FAILED",
  UNKNOWN: "UNKNOWN",
} as const;

export type RefundStatus = (typeof REFUND_STATUS)[keyof typeof REFUND_STATUS];

// --- Session Statuses ---
export const SESSION_STATUS = {
  DRAFT: "DRAFT",
  PUBLISHED: "PUBLISHED",
  BOOKING_OPEN: "BOOKING_OPEN",
  BOOKING_CLOSED: "BOOKING_CLOSED",
  SOLD_OUT: "SOLD_OUT",
  CANCELLED: "CANCELLED",
  COMPLETED: "COMPLETED",
} as const;

export type SessionStatus = (typeof SESSION_STATUS)[keyof typeof SESSION_STATUS];

// --- Experience Statuses ---
export const EXPERIENCE_STATUS = {
  DRAFT: "DRAFT",
  PUBLISHED: "PUBLISHED",
  ARCHIVED: "ARCHIVED",
} as const;

export type ExperienceStatus =
  (typeof EXPERIENCE_STATUS)[keyof typeof EXPERIENCE_STATUS];

// --- Locations ---
export const SUPPORTED_CITIES = [
  "Haridwar",
  "Dehradun",
  "Rishikesh",
] as const;

export type SupportedCity = (typeof SUPPORTED_CITIES)[number];

// --- Enquiry Types ---
export const ENQUIRY_TYPES = [
  "Birthday Party",
  "Corporate Event",
  "Café Collaboration",
  "School Activity",
  "Private Gathering",
  "Couple Activity",
  "Celebration",
  "Other",
] as const;

export type EnquiryType = (typeof ENQUIRY_TYPES)[number];

// --- Availability Labels ---
export function getAvailabilityLabel(
  available: number,
  total: number
): "Available" | "Filling Fast" | "Sold Out" {
  if (available <= 0) return "Sold Out";
  const percentRemaining = (available / total) * 100;
  if (percentRemaining <= FILLING_FAST_THRESHOLD_PERCENT) return "Filling Fast";
  return "Available";
}
