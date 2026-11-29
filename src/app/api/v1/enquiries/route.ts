import { NextRequest } from "next/server";
import { createPrivateEnquiry } from "@/modules/enquiries/enquiry-service";
import { successResponse, errorResponse, ERROR_CODES } from "@/lib/validation/api-response";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = await createPrivateEnquiry(body);

    if (!result.success) {
      return errorResponse(
        ERROR_CODES.VALIDATION_ERROR,
        result.error || "Failed to submit enquiry",
        400
      );
    }

    return successResponse(
      { enquiryId: result.enquiryId, message: "Enquiry submitted successfully" },
      201
    );
  } catch {
    return errorResponse(
      ERROR_CODES.INTERNAL_ERROR,
      "An unexpected error occurred while submitting your enquiry",
      500
    );
  }
}
