import { z } from "zod";
import { SUPPORTED_CITIES, ENQUIRY_TYPES } from "@/config/constants";

/**
 * Shared validation schemas used across frontend and backend.
 * All validated with Zod for type-safe runtime validation.
 */

// --- Contact information ---
export const contactSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name is too long")
    .trim(),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number")
    .trim(),
  email: z
    .string()
    .email("Enter a valid email address")
    .max(254, "Email is too long")
    .trim()
    .toLowerCase(),
});

// --- Booking checkout ---
export const checkoutSchema = contactSchema.extend({
  sessionId: z.string().min(1, "Invalid session"),
  quantity: z
    .number()
    .int("Quantity must be a whole number")
    .min(1, "At least 1 participant required")
    .max(10, "Maximum 10 participants per booking"),
  specialRequirements: z
    .string()
    .max(500, "Special requirements cannot exceed 500 characters")
    .optional()
    .default(""),
  acceptedTerms: z.literal(true, {
    message: "You must accept the terms and conditions",
  }),
  marketingConsent: z.boolean().optional().default(false),
});

// --- Private enquiry ---
export const enquirySchema = contactSchema.extend({
  eventType: z.enum(ENQUIRY_TYPES, {
    message: "Select an event type",
  }),
  city: z.enum(SUPPORTED_CITIES, {
    message: "Select a city",
  }),
  preferredDate: z
    .string()
    .refine((val) => !isNaN(Date.parse(val)), "Enter a valid date")
    .optional(),
  estimatedParticipants: z
    .number()
    .int()
    .min(1, "At least 1 participant")
    .max(500, "Contact us directly for events larger than 500 participants")
    .optional(),
  additionalRequirements: z
    .string()
    .max(1000, "Requirements cannot exceed 1000 characters")
    .optional()
    .default(""),
});

// --- Admin: Experience ---
export const experienceSchema = z.object({
  title: z.string().min(3).max(200).trim(),
  categoryId: z.string().uuid(),
  shortDescription: z.string().min(10).max(300).trim(),
  description: z.string().min(50).max(5000).trim(),
  inclusions: z.array(z.string().min(1).max(200)).min(1),
  ageGuidelines: z.string().max(200).optional().default(""),
  faqs: z
    .array(
      z.object({
        question: z.string().min(1).max(300),
        answer: z.string().min(1).max(1000),
      })
    )
    .optional()
    .default([]),
  cancellationPolicy: z.string().max(2000).optional().default(""),
  seoTitle: z.string().max(60).optional().default(""),
  seoDescription: z.string().max(160).optional().default(""),
  slug: z
    .string()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be URL-safe (lowercase, hyphens only)")
    .max(100),
});

// --- Admin: Session ---
export const sessionSchema = z.object({
  experienceId: z.string().uuid(),
  venueId: z.string().uuid(),
  date: z.string().refine((val) => !isNaN(Date.parse(val)), "Enter a valid date"),
  startTime: z.string().regex(/^\d{2}:\d{2}$/, "Start time must be HH:MM format"),
  endTime: z.string().regex(/^\d{2}:\d{2}$/, "End time must be HH:MM format"),
  priceInPaise: z
    .number()
    .int("Price must be in whole paise")
    .min(100, "Minimum ticket price is ₹1"),
  maxParticipants: z
    .number()
    .int()
    .min(1, "At least 1 participant required")
    .max(500, "Maximum 500 participants per session"),
  maxSeatsPerBooking: z
    .number()
    .int()
    .min(1)
    .max(50)
    .optional()
    .default(10),
  bookingOpensAt: z.string().optional(),
  bookingClosesAt: z.string().optional(),
  internalNotes: z.string().max(1000).optional().default(""),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type CheckoutInput = z.input<typeof checkoutSchema>;
export type EnquiryInput = z.input<typeof enquirySchema>;
export type ExperienceInput = z.infer<typeof experienceSchema>;
export type SessionInput = z.infer<typeof sessionSchema>;
