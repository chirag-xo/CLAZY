import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/public/Header";
import { Footer } from "@/components/public/Footer";
import { CheckoutForm } from "@/components/public/CheckoutForm";
import { getSessionForCheckout } from "@/modules/experiences/experience-service";
import { ChevronRight, AlertCircle, ArrowLeft } from "lucide-react";

interface CheckoutPageProps {
  params: Promise<{ sessionId: string }>;
}

export const metadata = {
  title: "Guest Checkout | Clazy",
  description: "Reserve your workshop seats in under 2 minutes. Secure Razorpay payment.",
};

export default async function CheckoutPage({ params }: CheckoutPageProps) {
  const { sessionId } = await params;
  const data = await getSessionForCheckout(sessionId);

  if (!data) {
    notFound();
  }

  const { session, experience } = data;

  if (session.availableSeats <= 0) {
    return (
      <div className="flex min-h-screen flex-col bg-cream">
        <Header />
        <main className="flex-1 py-16 px-4 sm:px-6">
          <div className="mx-auto max-w-lg rounded-3xl border border-warm-beige bg-white p-8 sm:p-12 text-center shadow-sm">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FADBD8]/40 text-[#922B21]">
              <AlertCircle className="h-8 w-8" />
            </div>
            <h2 className="mt-4 font-display text-2xl font-bold text-dark-brown">
              Session Sold Out
            </h2>
            <p className="mt-2 text-sm text-brand-text-muted">
              All seats for this session of <strong>{experience.title}</strong> have been booked. Please choose an alternative slot or city.
            </p>
            <div className="mt-6">
              <Link
                href={`/experiences/${experience.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-terracotta/90"
              >
                <ArrowLeft className="h-4 w-4" />
                View Other Sessions
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <Header />

      <main className="flex-1 py-8 sm:py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Breadcrumb Navigation */}
          <nav className="mb-6 flex items-center gap-1.5 text-xs text-brand-text-muted">
            <Link href="/" className="hover:text-terracotta">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/experiences" className="hover:text-terracotta">
              Workshops
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href={`/experiences/${experience.slug}`} className="hover:text-terracotta">
              {experience.title}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-dark-brown font-medium">Checkout</span>
          </nav>

          <CheckoutForm session={session} experience={experience} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
