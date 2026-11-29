import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind CSS classes with conflict resolution.
 * Used by shadcn/ui components.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format amount from paise to display string.
 * @param paise - Amount in paise (integer)
 * @returns Formatted string like "₹349"
 */
export function formatAmount(paise: number): string {
  const rupees = paise / 100;
  return `₹${rupees.toLocaleString("en-IN")}`;
}

/**
 * Convert rupees to paise.
 * @param rupees - Amount in rupees
 * @returns Amount in paise (integer)
 */
export function toPaise(rupees: number): number {
  return Math.round(rupees * 100);
}

/**
 * Generate a human-readable booking reference.
 * Format: CLZ-XXXXXX (6 alphanumeric characters)
 * This is for display only — not used as a security token.
 */
export function generateBookingRef(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // No I, O, 0, 1 to avoid confusion
  let ref = "";
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  for (const byte of bytes) {
    ref += chars[byte % chars.length];
  }
  return `CLZ-${ref}`;
}

/**
 * Generate a secure random access token for booking details.
 * This is used for URL-based booking access (not the display reference).
 */
export function generateAccessToken(): string {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

/**
 * Sanitize a string for CSV export to prevent formula injection.
 * Prefixes dangerous characters with a single quote.
 */
export function sanitizeForCsv(value: string): string {
  if (/^[=+\-@\t\r]/.test(value)) {
    return `'${value}`;
  }
  return value;
}

/**
 * Truncate a string to a maximum length with ellipsis.
 */
export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength - 1) + "…";
}

/**
 * Generate a URL-safe slug from a string.
 */
export function slugify(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
