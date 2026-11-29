import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { logger } from "@/lib/logger";

/**
 * Standard API response types for consistent error handling.
 */
export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
}

export interface ApiErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;

/**
 * Create a successful JSON response.
 */
export function successResponse<T>(data: T, status = 200) {
  return NextResponse.json({ success: true, data } satisfies ApiSuccessResponse<T>, {
    status,
  });
}

/**
 * Create an error JSON response.
 */
export function errorResponse(
  code: string,
  message: string,
  status: number,
  details?: unknown
) {
  return NextResponse.json(
    { success: false, error: { code, message, details } } satisfies ApiErrorResponse,
    { status }
  );
}

/**
 * Standard error codes used across the API.
 */
export const ERROR_CODES = {
  // Client errors
  VALIDATION_ERROR: "VALIDATION_ERROR",
  NOT_FOUND: "NOT_FOUND",
  UNAUTHORIZED: "UNAUTHORIZED",
  FORBIDDEN: "FORBIDDEN",
  CONFLICT: "CONFLICT",
  RATE_LIMITED: "RATE_LIMITED",

  // Booking errors
  SESSION_UNAVAILABLE: "SESSION_UNAVAILABLE",
  INSUFFICIENT_SEATS: "INSUFFICIENT_SEATS",
  RESERVATION_EXPIRED: "RESERVATION_EXPIRED",
  BOOKING_NOT_FOUND: "BOOKING_NOT_FOUND",
  BOOKING_ALREADY_CONFIRMED: "BOOKING_ALREADY_CONFIRMED",
  BOOKING_CANCELLED: "BOOKING_CANCELLED",

  // Payment errors
  PAYMENT_FAILED: "PAYMENT_FAILED",
  PAYMENT_VERIFICATION_FAILED: "PAYMENT_VERIFICATION_FAILED",
  PAYMENT_AMOUNT_MISMATCH: "PAYMENT_AMOUNT_MISMATCH",
  DUPLICATE_PAYMENT: "DUPLICATE_PAYMENT",
  REFUND_FAILED: "REFUND_FAILED",
  REFUND_EXCEEDS_CAPTURED: "REFUND_EXCEEDS_CAPTURED",

  // Server errors
  INTERNAL_ERROR: "INTERNAL_ERROR",
  DATABASE_ERROR: "DATABASE_ERROR",
  EXTERNAL_SERVICE_ERROR: "EXTERNAL_SERVICE_ERROR",
} as const;

/**
 * Wrapper for API route handlers with standard error handling.
 */
export function withErrorHandler(
  handler: (request: Request) => Promise<NextResponse>
) {
  return async (request: Request) => {
    try {
      return await handler(request);
    } catch (error) {
      if (error instanceof ZodError) {
        return errorResponse(
          ERROR_CODES.VALIDATION_ERROR,
          "Invalid request data",
          400,
          error.issues
        );
      }

      logger.error("Unhandled API error", {
        error: error instanceof Error ? error.message : String(error),
        path: request.url,
        method: request.method,
      });

      return errorResponse(
        ERROR_CODES.INTERNAL_ERROR,
        "An unexpected error occurred. Please try again.",
        500
      );
    }
  };
}
