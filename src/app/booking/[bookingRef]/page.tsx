import React from "react";
import Link from "next/link";
import { Header } from "@/components/public/Header";
import { Footer } from "@/components/public/Footer";
import { getBookingDetails } from "@/modules/bookings/booking-service";
import { formatAmount } from "@/lib/utils";
import {
  CheckCircle2,
  Calendar,
  Clock,
  MapPin,
  ExternalLink,
  Sparkles,
  AlertCircle,
  ArrowRight,
} from "lucide-react";

interface BookingPageProps {
  params: Promise<{ bookingRef: string }>;
  searchParams: Promise<{ token?: string }>;
}

export const metadata = {
  title: "Booking Confirmed! | Clazy",
  description: "Your workshop spot is confirmed. Let the creativity begin!",
};

export default async function BookingConfirmationPage({
  params,
  searchParams,
}: BookingPageProps) {
  const { bookingRef } = await params;
  const { token } = await searchParams;

  const booking = await getBookingDetails(bookingRef, token);

  if (!booking) {
    return (
      <div className="flex min-h-screen flex-col bg-white">
        <Header />
        <main className="flex-1 py-16 px-4 sm:px-6">
          <div className="mx-auto max-w-lg rounded-3xl border border-[#E9DCD0] bg-white p-8 sm:p-12 text-center bh-shadow">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FCE0EA] text-[#B96C50]">
              <AlertCircle className="h-8 w-8" />
            </div>
            <h2 className="mt-4 font-display text-3xl font-normal text-dark-brown">
              Booking Not Found
            </h2>
            <p className="mt-2 text-sm text-cocoa font-medium">
              We couldn&apos;t locate booking reference <strong>{bookingRef}</strong>. Please check your reference code or link.
            </p>
            <div className="mt-6">
              <Link
                href="/experiences"
                className="bh-btn-shadow inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-2.5 text-xs font-extrabold text-white hover:bg-clay-hover"
              >
                Browse Workshops
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />

      <main className="flex-1 py-10 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          {/* Success Banner */}
          <div className="rounded-3xl border border-warm-beige bg-white p-6 sm:p-10 shadow-sm text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sage-green/20 text-[#405638]">
              <CheckCircle2 className="h-9 w-9" />
            </div>

            <span className="mt-4 inline-block font-handwritten text-2xl text-terracotta">
              You&apos;re in!
            </span>
            <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-dark-brown sm:text-4xl">
              Let the creativity begin.
            </h1>
            <p className="mt-2 text-sm text-brand-text-muted max-w-md mx-auto">
              We&apos;ve reserved your spots for <strong>{booking.experience.title}</strong>. A confirmation has been sent to <strong>{booking.customerEmail}</strong>.
            </p>

            {/* Prominent Booking Reference Pill */}
            <div className="mt-6 inline-flex flex-col items-center rounded-2xl border-2 border-dashed border-terracotta/40 bg-cream/50 px-6 py-3.5">
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-text-muted">
                Booking Reference
              </span>
              <span className="font-mono text-2xl font-bold tracking-wider text-terracotta mt-0.5">
                {booking.bookingRef}
              </span>
            </div>

            {/* Event Details Card */}
            <div className="mt-8 rounded-2xl border border-warm-beige bg-cream/30 p-6 text-left space-y-4">
              <div className="flex items-center justify-between border-b border-warm-beige pb-3">
                <span className="font-display text-lg font-bold text-dark-brown">
                  {booking.experience.title}
                </span>
                <span className="rounded-full bg-sage-green/20 px-3 py-1 text-xs font-semibold text-[#405638]">
                  {booking.quantity} {booking.quantity === 1 ? "Seat" : "Seats"} Confirmed
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs text-dark-brown">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-terracotta shrink-0" />
                  <span>
                    {new Date(booking.session.date).toLocaleDateString("en-IN", {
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
                    {booking.session.startTime.slice(0, 5)} – {booking.session.endTime.slice(0, 5)}
                  </span>
                </div>

                <div className="flex items-center gap-2 sm:col-span-2">
                  <MapPin className="h-4 w-4 text-terracotta shrink-0" />
                  <span>
                    {booking.session.venueName}, {booking.session.venueAddress}, {booking.session.city}
                  </span>
                </div>
              </div>

              {booking.session.mapsLink && (
                <div className="pt-1">
                  <a
                    href={booking.session.mapsLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta hover:underline"
                  >
                    Open in Google Maps
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>

            {/* Financial Summary */}
            <div className="mt-6 rounded-2xl border border-warm-beige bg-white p-5 text-left text-xs">
              <div className="flex justify-between py-1 text-brand-text-muted">
                <span>Primary Participant:</span>
                <span className="font-medium text-dark-brown">{booking.customerName}</span>
              </div>
              <div className="flex justify-between py-1 text-brand-text-muted">
                <span>Phone / WhatsApp:</span>
                <span className="font-medium text-dark-brown">{booking.customerPhone}</span>
              </div>
              <div className="flex justify-between py-1 text-brand-text-muted">
                <span>Payment Status:</span>
                <span className="font-medium text-sage-green">Paid ({booking.payment?.method || "Online"})</span>
              </div>
              <div className="border-t border-warm-beige mt-2 pt-2 flex justify-between font-display text-base font-bold text-dark-brown">
                <span>Amount Paid:</span>
                <span>{formatAmount(booking.totalAmountInPaise)}</span>
              </div>
            </div>

            {/* What to Bring & Reminders */}
            <div className="mt-6 rounded-2xl bg-warm-beige/30 p-5 text-left text-xs text-brand-text-muted space-y-1.5">
              <span className="font-semibold text-dark-brown flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-terracotta" /> Important workshop notes
              </span>
              <p>• Please arrive 10 minutes prior to session start so we can seat your party together.</p>
              <p>• We provide aprons, but recommend wearing clothes you don&apos;t mind getting a splash of paint on.</p>
              <p>• Your complimentary café beverage/snack will be served at your table.</p>
            </div>

            {/* Actions */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/experiences"
                className="w-full sm:w-auto rounded-full bg-terracotta px-6 py-3 text-xs font-semibold text-white shadow-sm hover:bg-terracotta/90 transition-colors text-center"
              >
                Browse More Experiences
              </Link>
              <Link
                href="/"
                className="w-full sm:w-auto rounded-full border border-warm-beige bg-white px-6 py-3 text-xs font-semibold text-dark-brown hover:bg-cream transition-colors text-center"
              >
                Return to Home
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
