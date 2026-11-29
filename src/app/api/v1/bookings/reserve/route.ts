import { NextRequest } from "next/server";
import { createBookingReservation } from "@/modules/bookings/booking-service";
import { successResponse, errorResponse, ERROR_CODES } from "@/lib/validation/api-response";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = await createBookingReservation(body);

    if (!result.success) {
      return errorResponse(
        result.errorCode || ERROR_CODES.VALIDATION_ERROR,
        result.error || "Failed to create reservation",
        400
      );
    }

    return successResponse(result, 201);
  } catch (error) {
    return errorResponse(
      ERROR_CODES.INTERNAL_ERROR,
      error instanceof Error ? error.message : "Internal booking error",
      500
    );
  }
}
