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
          color: "#B96C50", // Clazy Clay brand colour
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
          className="bh-shadow rounded-3xl border border-[#E9DCD0] bg-white p-6 sm:p-10"
        >
          <div className="flex items-center justify-between border-b border-[#E9DCD0] pb-6">
            <div>
              <h2 className="font-display text-3xl font-normal text-dark-brown">
                Guest Checkout
              </h2>
              <p className="mt-1 text-xs font-semibold text-cocoa">
                No account required. Instant confirmation delivered to your screen & WhatsApp/email.
              </p>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F4E8DC] text-terracotta">
              <ShieldCheck className="h-6 w-6" />
            </div>
          </div>

          {/* Mobile-only Full Workshop Poster Banner */}
          <div className="mt-5 rounded-2xl border border-[#E9DCD0] bg-[#FDFBF7] p-4 lg:hidden">
            {experience.posterUrl && (
              <div className="relative aspect-[4/5] w-full max-w-[280px] mx-auto overflow-hidden rounded-xl border border-[#E9DCD0] mb-3 shadow-xs">
                <img
                  src={experience.posterUrl}
                  alt={experience.title}
                  className="h-full w-full object-cover"
                />
              </div>
            )}
            <div className="text-center">
              <h3 className="font-display text-lg font-normal text-dark-brown">
                {experience.title}
              </h3>
              <p className="mt-1 text-xs font-bold text-cocoa">
                {session.venue.name}, {session.venue.city}
              </p>
              <p className="text-xs text-cocoa">
                {new Date(session.date).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" })} • {session.startTime.slice(0, 5)} – {session.endTime.slice(0, 5)}
              </p>
            </div>
          </div>

          {errorMessage && (
            <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-[#F1948A] bg-[#FCE0EA] p-4 text-xs font-bold text-[#922B21]">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Seat Quantity Selector */}
          <div className="mt-6 rounded-2xl border border-[#E9DCD0] bg-[#FDFBF7] p-5">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-display text-xl font-normal text-dark-brown block">
                  Select Seats
                </span>
                <span className="text-xs font-bold text-cocoa">
                  {formatAmount(session.priceInPaise)} per seat • Max {maxAllowed} available
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F4E8DC] text-dark-brown hover:bg-[#E9DCD0] disabled:opacity-40 transition-colors"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="font-display text-2xl font-normal text-dark-brown min-w-[2rem] text-center">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(Math.min(maxAllowed, quantity + 1))}
                  disabled={quantity >= maxAllowed}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F4E8DC] text-dark-brown hover:bg-[#E9DCD0] disabled:opacity-40 transition-colors"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Contact Details */}
          <div className="mt-6 space-y-4">
            <h3 className="font-display text-xl font-normal text-dark-brown">
              Participant Details
            </h3>

            <div>
              <label className="block text-xs font-extrabold text-dark-brown">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Ananya Sen"
                className="mt-1.5 w-full rounded-2xl border border-[#E9DCD0] bg-[#FAFAFA] px-4 py-3 text-sm font-semibold text-dark-brown focus:bg-white focus:border-terracotta focus:outline-none transition-colors"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-extrabold text-dark-brown">
                  Phone / WhatsApp Number *
                </label>
                <input
                  type="tel"
                  required
                  pattern="[6-9][0-9]{9}"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="10-digit mobile number"
                  className="mt-1.5 w-full rounded-2xl border border-[#E9DCD0] bg-[#FAFAFA] px-4 py-3 text-sm font-semibold text-dark-brown focus:bg-white focus:border-terracotta focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-dark-brown">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@example.com"
                  className="mt-1.5 w-full rounded-2xl border border-[#E9DCD0] bg-[#FAFAFA] px-4 py-3 text-sm font-semibold text-dark-brown focus:bg-white focus:border-terracotta focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-extrabold text-dark-brown">
                Special Requests / Dietary Notes (Optional)
              </label>
              <textarea
                rows={2}
                value={formData.specialRequirements}
                onChange={(e) =>
                  setFormData({ ...formData, specialRequirements: e.target.value })
                }
                placeholder="Left-handed painter, birthday celebration, seating preference, etc."
                className="mt-1.5 w-full rounded-2xl border border-[#E9DCD0] bg-[#FAFAFA] px-4 py-3 text-sm font-semibold text-dark-brown focus:bg-white focus:border-terracotta focus:outline-none resize-none transition-colors"
              />
            </div>
          </div>

          {/* Consents & Policy Acceptance */}
          <div className="mt-6 space-y-3 border-t border-[#E9DCD0] pt-6">
            <label className="flex items-start gap-3 cursor-pointer text-xs font-semibold text-cocoa">
              <input
                type="checkbox"
                required
                checked={formData.acceptedTerms}
                onChange={(e) =>
                  setFormData({ ...formData, acceptedTerms: e.target.checked })
                }
                className="mt-0.5 h-4 w-4 rounded text-terracotta border-[#E9DCD0] focus:ring-terracotta"
              />
              <span>
                I agree to the <strong className="text-dark-brown">Cancellation & Refund Policy</strong> (full refund up to 48 hrs prior) and workshop guidelines. *
              </span>
            </label>

            <label className="flex items-start gap-3 cursor-pointer text-xs font-semibold text-cocoa">
              <input
                type="checkbox"
                checked={formData.marketingConsent}
                onChange={(e) =>
                  setFormData({ ...formData, marketingConsent: e.target.checked })
                }
                className="mt-0.5 h-4 w-4 rounded text-terracotta border-[#E9DCD0] focus:ring-terracotta"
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
              className="bh-btn-shadow flex w-full items-center justify-center gap-2 rounded-full bg-terracotta py-4 text-base font-extrabold text-white transition-all hover:bg-clay-hover hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Holding Seats...
                </>
              ) : (
                <>
                  <CreditCard className="h-5 w-5" />
                  Proceed to Pay {formatAmount(totalAmountInPaise)}
                </>
              )}
            </button>
            <p className="mt-2.5 text-center text-xs font-semibold text-cocoa">
              Secured by Razorpay • UPI, Google Pay, Cards, Netbanking
            </p>
          </div>
        </form>
      </div>

      {/* Right Column: Workshop Summary Card */}
      <div className="lg:col-span-5">
        <div className="bh-shadow rounded-3xl border border-[#E9DCD0] bg-white p-6 sm:p-7 sticky top-24">
          <h3 className="font-display text-2xl font-normal text-dark-brown mb-4">
            Order Summary
          </h3>

          {/* Full Workshop Poster */}
          {experience.posterUrl && (
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#F4E8DC] border border-[#E9DCD0] mb-4 shadow-xs">
              <img
                src={experience.posterUrl}
                alt={experience.title}
                className="h-full w-full object-cover"
              />
            </div>
          )}

          <div className="border-b border-[#E9DCD0] pb-4">
            <h4 className="font-display text-xl font-normal text-dark-brown">
              {experience.title}
            </h4>
            <div className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-cocoa">
              <MapPin className="h-3.5 w-3.5 text-terracotta shrink-0" />
              <span>{session.venue.name}, {session.venue.city}</span>
            </div>
          </div>

          {/* Timing Meta */}
          <div className="mt-5 space-y-2 border-b border-[#E9DCD0] pb-5 text-xs font-bold text-dark-brown">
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
          <div className="mt-5 space-y-2 text-xs font-semibold">
            <div className="flex justify-between text-cocoa">
              <span>Ticket price ({formatAmount(session.priceInPaise)} × {quantity})</span>
              <span className="text-dark-brown font-bold">{formatAmount(totalAmountInPaise)}</span>
            </div>
            <div className="flex justify-between text-cocoa">
              <span>Materials & Café Beverage</span>
              <span className="rounded-full bg-[#DDF0E4] px-2 py-0.5 text-[11px] font-extrabold text-[#2D6643]">Included</span>
            </div>
            <div className="border-t border-[#E9DCD0] pt-4 flex justify-between items-baseline text-dark-brown">
              <span className="font-display text-lg font-normal">Total Payable</span>
              <span className="font-display text-2xl font-normal text-dark-brown">
                {formatAmount(totalAmountInPaise)}
              </span>
            </div>
          </div>

          {/* Trust reassurance */}
          <div className="mt-6 rounded-2xl bg-[#FFF1CC]/60 border border-[#FED57D]/40 p-4 text-xs font-semibold text-[#5C4510] space-y-1">
            <span className="font-bold flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-terracotta" /> What happens next?
            </span>
            <p className="leading-relaxed">
              Your seats are held for 10 minutes while you complete payment. Upon confirmation, your booking pass and café directions will appear instantly on screen.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
