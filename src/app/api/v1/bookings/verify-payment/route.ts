import { NextRequest } from "next/server";
import { verifyAndConfirmBooking } from "@/modules/bookings/booking-service";
import { successResponse, errorResponse, ERROR_CODES } from "@/lib/validation/api-response";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.bookingRef || !body.razorpayOrderId || !body.razorpayPaymentId || !body.razorpaySignature) {
      return errorResponse(
        ERROR_CODES.VALIDATION_ERROR,
        "Missing required payment verification parameters",
        400
      );
    }

    const result = await verifyAndConfirmBooking({
      bookingRef: body.bookingRef,
      razorpayOrderId: body.razorpayOrderId,
      razorpayPaymentId: body.razorpayPaymentId,
      razorpaySignature: body.razorpaySignature,
      paymentMethod: body.paymentMethod,
    });

    if (!result.success) {
      return errorResponse(
        ERROR_CODES.PAYMENT_VERIFICATION_FAILED,
        result.error || "Payment verification failed",
        400
      );
    }

    return successResponse(result, 200);
  } catch (error) {
    return errorResponse(
      ERROR_CODES.INTERNAL_ERROR,
      error instanceof Error ? error.message : "Payment confirmation error",
      500
    );
  }
}
