import { describe, it, expect } from "vitest";
import {
  createBookingReservation,
  verifyAndConfirmBooking,
  getBookingDetails,
} from "@/modules/bookings/booking-service";
import {
  verifyPaymentSignature,
} from "@/modules/payments/razorpay-service";

describe("Booking Engine & Reservation Flow", () => {
  it("rejects reservation when seats exceed available capacity", async () => {
    const result = await createBookingReservation({
      sessionId: "s0000000-0000-0000-0000-000000000001",
      quantity: 10, // session only has 4 seats available
      name: "Rohan Verma",
      phone: "9876543210",
      email: "rohan@example.com",
      acceptedTerms: true,
    });

    expect(result.success).toBe(false);
    expect(result.errorCode).toBe("INSUFFICIENT_SEATS");
  });

  it("successfully creates temporary reservation with Razorpay order", async () => {
    const result = await createBookingReservation({
      sessionId: "s0000000-0000-0000-0000-000000000001",
      quantity: 2,
      name: "Pooja Hegde",
      phone: "9876543211",
      email: "pooja@example.com",
      acceptedTerms: true,
    });

    expect(result.success).toBe(true);
    expect(result.bookingRef).toMatch(/^CLZ-[A-Z2-9]{6}$/);
    expect(result.accessToken).toBeDefined();
    expect(result.totalAmountInPaise).toBe(34900 * 2); // 69800 paise = ₹698
    expect(result.razorpayOrder).toBeDefined();
    expect(result.razorpayOrder?.amountInPaise).toBe(69800);
  });

  it("verifies and confirms booking upon successful payment", async () => {
    // 1. Create reservation
    const reservation = await createBookingReservation({
      sessionId: "s0000000-0000-0000-0000-000000000002",
      quantity: 1,
      name: "Aman Gupta",
      phone: "9876543212",
      email: "aman@example.com",
      acceptedTerms: true,
    });

    expect(reservation.success).toBe(true);

    // 2. Confirm booking
    const confirmation = await verifyAndConfirmBooking({
      bookingRef: reservation.bookingRef!,
      razorpayOrderId: reservation.razorpayOrder!.orderId,
      razorpayPaymentId: "pay_test_12345",
      razorpaySignature: "mock_test_signature",
      paymentMethod: "UPI",
    });

    expect(confirmation.success).toBe(true);

    // 3. Fetch booking details
    const details = await getBookingDetails(
      reservation.bookingRef!,
      reservation.accessToken
    );

    expect(details).not.toBeNull();
    expect(details?.status).toBe("CONFIRMED");
    expect(details?.customerName).toBe("Aman Gupta");
    expect(details?.payment?.razorpayPaymentId).toBe("pay_test_12345");
  });

  it("prevents unauthorized access if access token does not match", async () => {
    const reservation = await createBookingReservation({
      sessionId: "s0000000-0000-0000-0000-000000000002",
      quantity: 1,
      name: "Sneha Roy",
      phone: "9876543213",
      email: "sneha@example.com",
      acceptedTerms: true,
    });

    const details = await getBookingDetails(
      reservation.bookingRef!,
      "wrong-access-token"
    );

    expect(details).toBeNull();
  });
});

describe("Razorpay Signature Verification", () => {
  it("rejects forged signatures in live mode", () => {
    process.env.RAZORPAY_KEY_SECRET = "test_secret_key_123456789";

    const isVerified = verifyPaymentSignature({
      razorpayOrderId: "order_12345",
      razorpayPaymentId: "pay_67890",
      razorpaySignature: "forged_malicious_signature",
    });

    expect(isVerified).toBe(false);
  });
});
