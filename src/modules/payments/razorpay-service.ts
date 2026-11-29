import crypto from "crypto";
import Razorpay from "razorpay";
import { logger } from "@/lib/logger";

let razorpayInstance: Razorpay | null = null;

function getRazorpayClient(): Razorpay | null {
  if (razorpayInstance) return razorpayInstance;

  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret || keyId.startsWith("rzp_test_xxxx")) {
    return null;
  }

  razorpayInstance = new Razorpay({
    key_id: keyId,
    key_secret: keySecret,
  });

  return razorpayInstance;
}

export interface CreateOrderParams {
  bookingId: string;
  bookingRef: string;
  amountInPaise: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
}

export interface RazorpayOrderResult {
  orderId: string;
  amountInPaise: number;
  currency: string;
  keyId: string;
  isMock: boolean;
}

/**
 * Creates a Razorpay order on the backend.
 * Falls back to mock order in local development if live credentials are not set.
 */
export async function createPaymentOrder(
  params: CreateOrderParams
): Promise<RazorpayOrderResult> {
  const razorpay = getRazorpayClient();
  const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY_ID || "rzp_test_placeholder";

  // Fallback / mock mode when real keys are not configured yet
  if (!razorpay) {
    const mockOrderId = `order_mock_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    logger.info("Razorpay client not configured with real credentials; using mock order for dev preview", {
      mockOrderId,
      amountInPaise: params.amountInPaise,
      bookingRef: params.bookingRef,
    });

    return {
      orderId: mockOrderId,
      amountInPaise: params.amountInPaise,
      currency: "INR",
      keyId,
      isMock: true,
    };
  }

  try {
    const order = await razorpay.orders.create({
      amount: params.amountInPaise,
      currency: "INR",
      receipt: params.bookingRef,
      notes: {
        bookingId: params.bookingId,
        customerName: params.customerName,
        customerPhone: params.customerPhone,
      },
    });

    logger.info("Created Razorpay order successfully", {
      orderId: order.id,
      amount: order.amount,
      bookingRef: params.bookingRef,
    });

    return {
      orderId: order.id,
      amountInPaise: Number(order.amount),
      currency: order.currency,
      keyId,
      isMock: false,
    };
  } catch (error) {
    logger.error("Failed to create Razorpay order", {
      error: error instanceof Error ? error.message : String(error),
      bookingRef: params.bookingRef,
    });
    throw new Error("Failed to initialize payment gateway order");
  }
}

/**
 * Server-side payment signature verification.
 * Enforces cryptographic HMAC SHA256 check:
 * expectedSignature = hmac_sha256(order_id + "|" + payment_id, secret)
 */
export function verifyPaymentSignature(params: {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
}): boolean {
  const secret = process.env.RAZORPAY_KEY_SECRET;

  // In development without real keys, allow mock order verification
  if (!secret || secret === "your-razorpay-secret") {
    if (params.razorpayOrderId.startsWith("order_mock_")) {
      return true;
    }
    return false;
  }

  const generatedSignature = crypto
    .createHmac("sha256", secret)
    .update(`${params.razorpayOrderId}|${params.razorpayPaymentId}`)
    .digest("hex");

  const expectedBuffer = Buffer.from(generatedSignature);
  const receivedBuffer = Buffer.from(params.razorpaySignature);

  if (expectedBuffer.length !== receivedBuffer.length) {
    return false;
  }

  return crypto.timingSafeEqual(expectedBuffer, receivedBuffer);
}

/**
 * Validates Razorpay Webhook signature using raw payload string.
 */
export function verifyWebhookSignature(
  rawBody: string,
  signature: string
): boolean {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;

  if (!secret || secret === "your-webhook-secret") {
    // If webhook secret not set in dev, reject or bypass if explicit test header
    return false;
  }

  const expectedSignature = crypto
    .createHmac("sha256", secret)
    .update(rawBody)
    .digest("hex");

  const expectedBuffer = Buffer.from(expectedSignature);
  const receivedBuffer = Buffer.from(signature);

  if (expectedBuffer.length !== receivedBuffer.length) {
    return false;
  }

  return crypto.timingSafeEqual(expectedBuffer, receivedBuffer);
}
