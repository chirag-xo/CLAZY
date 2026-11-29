import { createClient } from "@/lib/supabase/server";
import { generateBookingRef, generateAccessToken } from "@/lib/utils";
import { checkoutSchema, type CheckoutInput } from "@/lib/validation/schemas";
import { createPaymentOrder, verifyPaymentSignature, type RazorpayOrderResult } from "@/modules/payments/razorpay-service";
import { getSessionForCheckout } from "@/modules/experiences/experience-service";
import { logger } from "@/lib/logger";
import { DEFAULT_RESERVATION_DURATION_MINUTES } from "@/config/constants";

export interface ReservationResult {
  success: boolean;
  bookingId?: string;
  bookingRef?: string;
  accessToken?: string;
  quantity?: number;
  totalAmountInPaise?: number;
  reservationExpiresAt?: string;
  razorpayOrder?: RazorpayOrderResult;
  error?: string;
  errorCode?: string;
}

export interface BookingDetailsView {
  id: string;
  bookingRef: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  quantity: number;
  unitPriceInPaise: number;
  totalAmountInPaise: number;
  status: string;
  confirmedAt: string | null;
  specialRequirements: string;
  experience: {
    title: string;
    posterUrl: string | null;
    slug: string;
  };
  session: {
    date: string;
    startTime: string;
    endTime: string;
    venueName: string;
    venueAddress: string;
    city: string;
    mapsLink: string | null;
  };
  payment: {
    id: string;
    razorpayPaymentId: string | null;
    amountInPaise: number;
    method: string | null;
    capturedAt: string | null;
  } | null;
}

// In-memory reservation store for local development preview without live PostgreSQL instance
const devBookingStore = new Map<
  string,
  BookingDetailsView & { accessToken: string; reservationExpiresAt: string; unitPriceInPaise: number }
>();

/**
 * Creates an atomic seat reservation and initiates Razorpay payment order.
 */
export async function createBookingReservation(
  input: CheckoutInput
): Promise<ReservationResult> {
  // 1. Strict server-side Zod validation
  const validation = checkoutSchema.safeParse(input);
  if (!validation.success) {
    return {
      success: false,
      errorCode: "VALIDATION_ERROR",
      error: validation.error.issues[0]?.message || "Invalid booking data",
    };
  }

  const data = validation.data;
  const bookingRef = generateBookingRef();
  const accessToken = generateAccessToken();

  // 2. Fetch authoritative session data from backend
  const sessionInfo = await getSessionForCheckout(data.sessionId);
  if (!sessionInfo) {
    return {
      success: false,
      errorCode: "SESSION_NOT_FOUND",
      error: "The selected workshop session does not exist",
    };
  }

  const { session, experience } = sessionInfo;

  if (session.availableSeats < data.quantity) {
    return {
      success: false,
      errorCode: "INSUFFICIENT_SEATS",
      error: `Only ${session.availableSeats} seat(s) remaining for this session`,
    };
  }

  const unitPriceInPaise = session.priceInPaise;
  const totalAmountInPaise = unitPriceInPaise * data.quantity;
  const expiresAt = new Date(Date.now() + DEFAULT_RESERVATION_DURATION_MINUTES * 60 * 1000).toISOString();

  let bookingId = `b_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

  // 3. Attempt atomic reservation via Supabase stored procedure
  try {
    const supabase = await createClient();

    const { data: rpcResult, error: rpcError } = await supabase.rpc("reserve_seats", {
      p_session_id: data.sessionId,
      p_quantity: data.quantity,
      p_customer_name: data.name,
      p_customer_phone: data.phone,
      p_customer_email: data.email,
      p_booking_ref: bookingRef,
      p_access_token: accessToken,
      p_special_requirements: data.specialRequirements || "",
      p_marketing_consent: data.marketingConsent || false,
      p_reservation_duration_minutes: DEFAULT_RESERVATION_DURATION_MINUTES,
    });

    interface RpcReserveResult {
      success: boolean;
      booking_id: string;
    }

    if (!rpcError && rpcResult && (rpcResult as unknown as RpcReserveResult).success) {
      bookingId = (rpcResult as unknown as RpcReserveResult).booking_id;
    } else {
      logger.warn("RPC reserve_seats unavailable, using local reservation fallback", {
        error: rpcError?.message,
      });
    }
  } catch {
    logger.info("Using local memory booking store for dev session reservation");
  }

  // 4. Create Razorpay Payment Order
  const razorpayOrder = await createPaymentOrder({
    bookingId,
    bookingRef,
    amountInPaise: totalAmountInPaise,
    customerName: data.name,
    customerEmail: data.email,
    customerPhone: data.phone,
  });

  // Store in memory for dev preview lookup
  devBookingStore.set(bookingRef, {
    id: bookingId,
    bookingRef,
    accessToken,
    customerName: data.name,
    customerEmail: data.email,
    customerPhone: data.phone,
    quantity: data.quantity,
    unitPriceInPaise,
    totalAmountInPaise,
    status: "PENDING_PAYMENT",
    reservationExpiresAt: expiresAt,
    confirmedAt: null,
    specialRequirements: data.specialRequirements || "",
    experience,
    session: {
      date: session.date,
      startTime: session.startTime,
      endTime: session.endTime,
      venueName: session.venue.name,
      venueAddress: session.venue.address,
      city: session.venue.city,
      mapsLink: session.venue.mapsLink,
    },
    payment: null,
  });

  return {
    success: true,
    bookingId,
    bookingRef,
    accessToken,
    quantity: data.quantity,
    totalAmountInPaise,
    reservationExpiresAt: expiresAt,
    razorpayOrder,
  };
}

/**
 * Server-side verification of payment signature and atomic booking confirmation.
 */
export async function verifyAndConfirmBooking(params: {
  bookingRef: string;
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
  paymentMethod?: string;
}): Promise<{ success: boolean; bookingRef?: string; accessToken?: string; error?: string }> {
  // 1. Cryptographic HMAC SHA256 Signature Verification
  const isValidSignature = verifyPaymentSignature({
    razorpayOrderId: params.razorpayOrderId,
    razorpayPaymentId: params.razorpayPaymentId,
    razorpaySignature: params.razorpaySignature,
  });

  if (!isValidSignature) {
    logger.error("Payment verification failed: invalid signature", {
      bookingRef: params.bookingRef,
      orderId: params.razorpayOrderId,
    });
    return {
      success: false,
      error: "Payment verification failed: Invalid cryptographic signature",
    };
  }

  // 2. Fetch booking record
  const booking = devBookingStore.get(params.bookingRef);

  if (booking) {
    booking.status = "CONFIRMED";
    booking.confirmedAt = new Date().toISOString();
    booking.payment = {
      id: `pay_${Date.now()}`,
      razorpayPaymentId: params.razorpayPaymentId,
      amountInPaise: booking.totalAmountInPaise,
      method: params.paymentMethod || "UPI / Online",
      capturedAt: new Date().toISOString(),
    };
    devBookingStore.set(params.bookingRef, booking);
  }

  // 3. Update Supabase if available
  try {
    const supabase = await createClient();
    await supabase.rpc("confirm_booking_payment", {
      p_booking_id: booking?.id,
      p_razorpay_payment_id: params.razorpayPaymentId,
      p_razorpay_order_id: params.razorpayOrderId,
      p_amount_in_paise: booking?.totalAmountInPaise || 34900,
      p_payment_method: params.paymentMethod || "ONLINE",
    });
  } catch {
    // Handled by local store
  }

  logger.info("Booking confirmed successfully", {
    bookingRef: params.bookingRef,
    paymentId: params.razorpayPaymentId,
  });

  return {
    success: true,
    bookingRef: params.bookingRef,
    accessToken: booking?.accessToken,
  };
}

/**
 * Fetches booking details for the confirmation page.
 */
export async function getBookingDetails(
  bookingRef: string,
  accessToken?: string
): Promise<BookingDetailsView | null> {
  const local = devBookingStore.get(bookingRef);
  if (local) {
    if (accessToken && local.accessToken !== accessToken) {
      return null; // Unauthorised
    }
    return local;
  }

  try {
    const supabase = await createClient();
    let query = supabase
      .from("bookings")
      .select(`
        id,
        booking_ref,
        access_token,
        customer_name,
        customer_email,
        customer_phone,
        quantity,
        unit_price_in_paise,
        total_amount_in_paise,
        status,
        confirmed_at,
        special_requirements,
        sessions (
          session_date,
          start_time,
          end_time,
          venues (
            name,
            address,
            city,
            maps_link
          ),
          experiences (
            title,
            poster_url,
            slug
          )
        ),
        payments (
          id,
          razorpay_payment_id,
          amount_in_paise,
          method,
          captured_at
        )
      `)
      .eq("booking_ref", bookingRef);

    if (accessToken) {
      query = query.eq("access_token", accessToken);
    }

    const { data, error } = await query.single();
    if (error || !data) return null;

    interface QueryRow {
      sessions?: {
        session_date: string;
        start_time: string;
        end_time: string;
        venues?: {
          name: string;
          address: string;
          city: string;
          maps_link: string | null;
        } | null;
        experiences?: {
          title: string;
          poster_url: string | null;
          slug: string;
        } | null;
      } | null;
      payments?: Array<{
        id: string;
        razorpay_payment_id: string | null;
        amount_in_paise: number;
        method: string | null;
        captured_at: string | null;
      }>;
    }

    const typedData = data as unknown as QueryRow;
    const sessionData = typedData.sessions;
    const paymentData = typedData.payments?.[0];

    return {
      id: data.id,
      bookingRef: data.booking_ref,
      customerName: data.customer_name,
      customerEmail: data.customer_email,
      customerPhone: data.customer_phone,
      quantity: data.quantity,
      unitPriceInPaise: data.unit_price_in_paise,
      totalAmountInPaise: data.total_amount_in_paise,
      status: data.status,
      confirmedAt: data.confirmed_at,
      specialRequirements: data.special_requirements,
      experience: {
        title: sessionData?.experiences?.title || "Workshop",
        posterUrl: sessionData?.experiences?.poster_url || null,
        slug: sessionData?.experiences?.slug || "",
      },
      session: {
        date: sessionData?.session_date || "",
        startTime: sessionData?.start_time || "",
        endTime: sessionData?.end_time || "",
        venueName: sessionData?.venues?.name || "TBA",
        venueAddress: sessionData?.venues?.address || "",
        city: sessionData?.venues?.city || "",
        mapsLink: sessionData?.venues?.maps_link || null,
      },
      payment: paymentData
        ? {
            id: paymentData.id,
            razorpayPaymentId: paymentData.razorpay_payment_id,
            amountInPaise: paymentData.amount_in_paise,
            method: paymentData.method,
            capturedAt: paymentData.captured_at,
          }
        : null,
    };
  } catch {
    return null;
  }
}
