import { NextRequest, NextResponse } from "next/server";
import { verifyWebhookSignature } from "@/modules/payments/razorpay-service";
import { verifyAndConfirmBooking } from "@/modules/bookings/booking-service";
import { createClient } from "@/lib/supabase/server";
import { logger } from "@/lib/logger";

const processedWebhooks = new Set<string>();

export async function POST(request: NextRequest) {
  try {
    const rawBody = await request.text();
    const signature = request.headers.get("x-razorpay-signature");

    if (!signature) {
      logger.warn("Razorpay webhook received without signature header");
      return NextResponse.json({ error: "Missing signature" }, { status: 400 });
    }

    // 1. Signature verification
    const isValid = verifyWebhookSignature(rawBody, signature);
    const isDev = process.env.NODE_ENV !== "production" && (!process.env.RAZORPAY_WEBHOOK_SECRET || process.env.RAZORPAY_WEBHOOK_SECRET === "your-webhook-secret");

    if (!isValid && !isDev) {
      logger.error("Razorpay webhook invalid signature");
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }

    const payload = JSON.parse(rawBody);
    const eventId = payload.event_id || `evt_${Date.now()}`;
    const eventType = payload.event;

    // 2. Deduplication check
    if (processedWebhooks.has(eventId)) {
      logger.info("Ignoring duplicate webhook delivery", { eventId, eventType });
      return NextResponse.json({ status: "already_processed" }, { status: 200 });
    }
    processedWebhooks.add(eventId);

    logger.info("Processing Razorpay webhook event", { eventType, eventId });

    // 3. Record in DB if available
    try {
      const supabase = await createClient();
      await supabase.from("webhook_events").insert({
        event_id: eventId,
        event_type: eventType,
        payload,
        processed: true,
        processed_at: new Date().toISOString(),
      });
    } catch {
      // Local fallback
    }

    // 4. Handle event types
    if (eventType === "order.paid" || eventType === "payment.captured") {
      const paymentEntity = payload.payload?.payment?.entity;
      const orderEntity = payload.payload?.order?.entity;

      const orderId = paymentEntity?.order_id || orderEntity?.id;
      const paymentId = paymentEntity?.id;
      const bookingRef = orderEntity?.receipt || paymentEntity?.notes?.bookingRef;

      if (bookingRef && orderId && paymentId) {
        await verifyAndConfirmBooking({
          bookingRef,
          razorpayOrderId: orderId,
          razorpayPaymentId: paymentId,
          razorpaySignature: signature,
          paymentMethod: paymentEntity?.method,
        });
      }
    }

    return NextResponse.json({ status: "ok" }, { status: 200 });
  } catch (error) {
    logger.error("Error processing Razorpay webhook", {
      error: error instanceof Error ? error.message : String(error),
    });
    return NextResponse.json({ error: "Webhook handling failed" }, { status: 500 });
  }
}
