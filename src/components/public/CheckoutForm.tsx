"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { formatAmount } from "@/lib/utils";
import { type SessionDetail } from "@/modules/experiences/experience-service";
import {
  Calendar,
  Clock,
  MapPin,
  ShieldCheck,
  CreditCard,
  Plus,
  Minus,
  Loader2,
  AlertCircle,
  Sparkles,
} from "lucide-react";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
  }
}

interface CheckoutFormProps {
  session: SessionDetail;
  experience: {
    id: string;
    title: string;
    posterUrl: string | null;
    slug: string;
  };
}

export function CheckoutForm({ session, experience }: CheckoutFormProps) {
  const router = useRouter();

  const [quantity, setQuantity] = useState<number>(1);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    specialRequirements: "",
    acceptedTerms: false,
    marketingConsent: false,
  });

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const maxAllowed = Math.min(session.availableSeats, session.maxSeatsPerBooking || 10);
  const totalAmountInPaise = session.priceInPaise * quantity;

  // Dynamically load Razorpay checkout script
  const loadRazorpayScript = (): Promise<boolean> => {
    return new Promise((resolve) => {
      if (typeof window !== "undefined" && window.Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);

    if (!formData.acceptedTerms) {
      setErrorMessage("Please accept the cancellation & workshop terms to continue.");
      setLoading(false);
      return;
    }

    try {
      // 1. Create temporary seat reservation & Razorpay order
      const reserveResponse = await fetch("/api/v1/bookings/reserve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId: session.id,
          quantity,
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          specialRequirements: formData.specialRequirements,
          acceptedTerms: true,
          marketingConsent: formData.marketingConsent,
        }),
      });

      const reserveData = await reserveResponse.json();

      if (!reserveResponse.ok || !reserveData.success) {
        throw new Error(reserveData.error?.message || "Seat reservation failed");
      }

      const { bookingRef, accessToken, razorpayOrder } = reserveData.data;

      // 2. If running in mock/preview mode without live Razorpay keys
      if (razorpayOrder.isMock) {
        // Simulate successful test checkout
        const verifyRes = await fetch("/api/v1/bookings/verify-payment", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            bookingRef,
            razorpayOrderId: razorpayOrder.orderId,
            razorpayPaymentId: `pay_mock_${Date.now()}`,
            razorpaySignature: "mock_test_signature",
            paymentMethod: "UPI (Mock Test)",
          }),
        });

        const verifyData = await verifyRes.json();
        if (verifyData.success) {
          router.push(`/booking/${bookingRef}?token=${accessToken}`);
          return;
        }
      }

      // 3. Load Razorpay Checkout SDK for live/test checkout
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        throw new Error("Unable to load Razorpay payment gateway. Please check your internet connection.");
      }

      const options = {
        key: razorpayOrder.keyId,
        amount: razorpayOrder.amountInPaise,
        currency: razorpayOrder.currency,
        name: "Clazy Experiences",
        description: `${experience.title} (${quantity} seats)`,
        order_id: razorpayOrder.orderId,
        prefill: {
          name: formData.name,
          email: formData.email,
          contact: formData.phone,
        },
        theme: {
          color: "#B96C50", // Clazy Terracotta brand colour
        },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          try {
            const verifyRes = await fetch("/api/v1/bookings/verify-payment", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                bookingRef,
                razorpayOrderId: response.razorpay_order_id,
                razorpayPaymentId: response.razorpay_payment_id,
                razorpaySignature: response.razorpay_signature,
              }),
            });

            const verifyData = await verifyRes.json();

            if (verifyData.success) {
              router.push(`/booking/${bookingRef}?token=${accessToken}`);
            } else {
              setErrorMessage(
                verifyData.error?.message ||
                  "Payment captured but verification encountered an issue. Please contact support."
              );
            }
          } catch {
            setErrorMessage("Payment verification timeout. Please check your confirmation email.");
          }
        },
        modal: {
          ondismiss: () => {
            setLoading(false);
          },
        },
      };

      if (!window.Razorpay) {
        throw new Error("Razorpay SDK could not be loaded");
      }

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
    } catch (err: unknown) {
      setLoading(false);
      setErrorMessage(err instanceof Error ? err.message : "An unexpected checkout error occurred");
    }
  };

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
      {/* Left Column: Guest Contact & Quantity Form */}
      <div className="lg:col-span-7">
        <form
          onSubmit={handlePay}
          className="rounded-3xl border border-warm-beige bg-white p-6 sm:p-10 shadow-sm"
        >
          <div className="flex items-center justify-between border-b border-warm-beige pb-6">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-dark-brown">
                Guest Checkout
              </h2>
              <p className="mt-1 text-xs text-brand-text-muted">
                No account required. Instant confirmation delivered to your screen & email.
              </p>
            </div>
            <ShieldCheck className="h-7 w-7 text-terracotta shrink-0" />
          </div>

          {/* Mobile-only Workshop Info Banner */}
          <div className="mt-4 flex items-center gap-3 rounded-2xl border border-warm-beige bg-cream/50 p-3 lg:hidden">
            {experience.posterUrl && (
              <img
                src={experience.posterUrl}
                alt={experience.title}
                className="h-12 w-12 rounded-xl object-cover shrink-0"
              />
            )}
            <div className="min-w-0 flex-1">
              <h3 className="font-display text-sm font-bold text-dark-brown truncate">
                {experience.title}
              </h3>
              <p className="text-xs text-brand-text-muted truncate">
                {session.venue.name}, {session.venue.city} • {new Date(session.date).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })}
              </p>
            </div>
          </div>

          {errorMessage && (
            <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-[#F1948A] bg-[#FADBD8]/40 p-4 text-xs text-[#922B21]">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Seat Quantity Selector */}
          <div className="mt-6 rounded-2xl border border-warm-beige bg-cream/40 p-5">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-display text-base font-bold text-dark-brown block">
                  Select Seats
                </span>
                <span className="text-xs text-brand-text-muted">
                  {formatAmount(session.priceInPaise)} per seat • Max {maxAllowed} available
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-warm-beige bg-white text-dark-brown hover:bg-cream disabled:opacity-40"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="font-display text-lg font-bold text-dark-brown min-w-[1.5rem] text-center">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(Math.min(maxAllowed, quantity + 1))}
                  disabled={quantity >= maxAllowed}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-warm-beige bg-white text-dark-brown hover:bg-cream disabled:opacity-40"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Contact Details */}
          <div className="mt-6 space-y-4">
            <h3 className="font-display text-lg font-bold text-dark-brown">
              Primary Participant Contact
            </h3>

            <div>
              <label className="block text-xs font-semibold text-dark-brown">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Ananya Sen"
                className="mt-1 w-full rounded-xl border border-warm-beige bg-cream/20 px-3.5 py-2.5 text-sm text-dark-brown focus:border-terracotta focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-dark-brown">
                  Phone / WhatsApp Number *
                </label>
                <input
                  type="tel"
                  required
                  pattern="[6-9][0-9]{9}"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="10-digit mobile number"
                  className="mt-1 w-full rounded-xl border border-warm-beige bg-cream/20 px-3.5 py-2.5 text-sm text-dark-brown focus:border-terracotta focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-dark-brown">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@example.com"
                  className="mt-1 w-full rounded-xl border border-warm-beige bg-cream/20 px-3.5 py-2.5 text-sm text-dark-brown focus:border-terracotta focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-dark-brown">
                Special Requests / Dietary Notes (Optional)
              </label>
              <textarea
                rows={2}
                value={formData.specialRequirements}
                onChange={(e) =>
                  setFormData({ ...formData, specialRequirements: e.target.value })
                }
                placeholder="Left-handed painter, birthday message on table, etc."
                className="mt-1 w-full rounded-xl border border-warm-beige bg-cream/20 px-3.5 py-2.5 text-sm text-dark-brown focus:border-terracotta focus:outline-none resize-none"
              />
            </div>
          </div>

          {/* Consents & Policy Acceptance */}
          <div className="mt-6 space-y-3 border-t border-warm-beige pt-6">
            <label className="flex items-start gap-3 cursor-pointer text-xs text-brand-text-muted">
              <input
                type="checkbox"
                required
                checked={formData.acceptedTerms}
                onChange={(e) =>
                  setFormData({ ...formData, acceptedTerms: e.target.checked })
                }
                className="mt-0.5 h-4 w-4 rounded text-terracotta border-warm-beige focus:ring-terracotta"
              />
              <span>
                I agree to the <strong>Cancellation & Refund Policy</strong> (full refund up to 48 hrs prior) and workshop guidelines. *
              </span>
            </label>

            <label className="flex items-start gap-3 cursor-pointer text-xs text-brand-text-muted">
              <input
                type="checkbox"
                checked={formData.marketingConsent}
                onChange={(e) =>
                  setFormData({ ...formData, marketingConsent: e.target.checked })
                }
                className="mt-0.5 h-4 w-4 rounded text-terracotta border-warm-beige focus:ring-terracotta"
              />
              <span>
                Send me updates on future weekend workshops via WhatsApp / email.
              </span>
            </label>
          </div>

          {/* Submit / Pay CTA */}
          <div className="mt-8">
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-terracotta py-4 text-base font-semibold text-white shadow-sm transition-all hover:bg-terracotta/90 disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Reserving Seats...
                </>
              ) : (
                <>
                  <CreditCard className="h-5 w-5" />
                  Proceed to Pay {formatAmount(totalAmountInPaise)}
                </>
              )}
            </button>
            <p className="mt-2 text-center text-xs text-brand-text-muted">
              Secured by Razorpay • UPI, Credit/Debit Cards, Netbanking
            </p>
          </div>
        </form>
      </div>

      {/* Right Column: Workshop Summary Card */}
      <div className="lg:col-span-5">
        <div className="rounded-3xl border border-warm-beige bg-white p-6 sm:p-8 shadow-sm">
          <h3 className="font-display text-xl font-bold text-dark-brown mb-4">
            Order Summary
          </h3>

          <div className="flex gap-4 border-b border-warm-beige pb-5">
            {experience.posterUrl && (
              <div className="relative h-20 w-20 overflow-hidden rounded-xl bg-warm-beige shrink-0">
                <img
                  src={experience.posterUrl}
                  alt={experience.title}
                  className="h-full w-full object-cover"
                />
              </div>
            )}
            <div>
              <h4 className="font-display text-base font-bold text-dark-brown">
                {experience.title}
              </h4>
              <div className="mt-1 flex items-center gap-1.5 text-xs text-brand-text-muted">
                <MapPin className="h-3.5 w-3.5 text-terracotta shrink-0" />
                <span>{session.venue.name}, {session.venue.city}</span>
              </div>
            </div>
          </div>

          {/* Timing Meta */}
          <div className="mt-5 space-y-2 border-b border-warm-beige pb-5 text-xs text-dark-brown">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-terracotta shrink-0" />
              <span>
                {new Date(session.date).toLocaleDateString("en-IN", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-terracotta shrink-0" />
              <span>
                {session.startTime.slice(0, 5)} – {session.endTime.slice(0, 5)}
              </span>
            </div>
          </div>

          {/* Pricing Breakdown */}
          <div className="mt-5 space-y-2 text-xs">
            <div className="flex justify-between text-brand-text-muted">
              <span>Ticket price ({formatAmount(session.priceInPaise)} × {quantity})</span>
              <span>{formatAmount(totalAmountInPaise)}</span>
            </div>
            <div className="flex justify-between text-brand-text-muted">
              <span>Taxes & Café Inclusions</span>
              <span className="text-sage-green font-semibold">Included</span>
            </div>
            <div className="border-t border-warm-beige pt-3 flex justify-between font-display text-lg font-bold text-dark-brown">
              <span>Total Payable</span>
              <span>{formatAmount(totalAmountInPaise)}</span>
            </div>
          </div>

          {/* Trust reassurance */}
          <div className="mt-6 rounded-2xl bg-cream/60 p-4 text-xs text-brand-text-muted space-y-1.5">
            <span className="font-semibold text-dark-brown flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-terracotta" /> What happens next?
            </span>
            <p>
              Your seats are temporarily held for 10 minutes while you complete payment. Upon successful confirmation, you will receive an instant booking pass and directions to the café.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
