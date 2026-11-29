/**
 * Clazy Type Definitions
 * Core domain types used across the application.
 * These match the database schema defined in Phase 1.
 */

export * from "./database";

// --- Category ---
export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

// --- Experience ---
export interface Experience {
  id: string;
  categoryId: string;
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  posterUrl: string | null;
  galleryUrls: string[];
  inclusions: string[];
  ageGuidelines: string;
  faqs: FAQ[];
  cancellationPolicy: string;
  seoTitle: string;
  seoDescription: string;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  createdAt: string;
  updatedAt: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

// --- Venue ---
export interface Venue {
  id: string;
  name: string;
  address: string;
  city: string;
  mapsLink: string | null;
  createdAt: string;
  updatedAt: string;
}

// --- Session ---
export interface Session {
  id: string;
  experienceId: string;
  venueId: string;
  date: string;
  startTime: string;
  endTime: string;
  priceInPaise: number;
  maxParticipants: number;
  confirmedSeats: number;
  reservedSeats: number;
  maxSeatsPerBooking: number;
  bookingOpensAt: string | null;
  bookingClosesAt: string | null;
  status: string;
  internalNotes: string;
  createdAt: string;
  updatedAt: string;
}

// --- Booking ---
export interface Booking {
  id: string;
  bookingRef: string;
  accessToken: string;
  sessionId: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  quantity: number;
  unitPriceInPaise: number;
  totalAmountInPaise: number;
  specialRequirements: string;
  marketingConsent: boolean;
  status: string;
  reservationExpiresAt: string | null;
  confirmedAt: string | null;
  cancelledAt: string | null;
  createdAt: string;
  updatedAt: string;
}

// --- Payment ---
export interface Payment {
  id: string;
  bookingId: string;
  razorpayOrderId: string;
  razorpayPaymentId: string | null;
  amountInPaise: number;
  currency: string;
  status: string;
  method: string | null;
  capturedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

// --- Refund ---
export interface Refund {
  id: string;
  paymentId: string;
  razorpayRefundId: string | null;
  amountInPaise: number;
  reason: string;
  status: string;
  processedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

// --- Private Enquiry ---
export interface PrivateEnquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  eventType: string;
  city: string;
  preferredDate: string | null;
  estimatedParticipants: number | null;
  additionalRequirements: string;
  status: "NEW" | "CONTACTED" | "CONFIRMED" | "DECLINED";
  createdAt: string;
  updatedAt: string;
}

// --- Admin Profile ---
export interface AdminProfile {
  id: string;
  userId: string;
  displayName: string;
  role: "SUPER_ADMIN" | "ADMIN" | "VIEWER";
  createdAt: string;
  updatedAt: string;
}
