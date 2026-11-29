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
      <div className="flex min-h-screen flex-col bg-white">
        <Header />
        <main className="flex-1 py-16 px-4 sm:px-6">
          <div className="mx-auto max-w-lg rounded-3xl border border-[#E9DCD0] bg-white p-8 sm:p-12 text-center bh-shadow">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FCE0EA] text-[#B96C50]">
              <AlertCircle className="h-8 w-8" />
            </div>
            <h2 className="mt-4 font-display text-3xl font-normal text-dark-brown">
              Session Sold Out
            </h2>
            <p className="mt-2 text-sm text-cocoa font-medium">
              All seats for this session of <strong>{experience.title}</strong> have been booked. Please choose an alternative slot or city.
            </p>
            <div className="mt-6">
              <Link
                href={`/experiences/${experience.slug}`}
                className="bh-btn-shadow inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-2.5 text-xs font-extrabold text-white hover:bg-clay-hover"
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
    <div className="flex min-h-screen flex-col bg-white">
      <Header />

      <main className="flex-1 py-8 sm:py-12 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Breadcrumb Navigation */}
          <nav className="mb-6 flex items-center gap-1.5 text-xs font-bold text-cocoa">
            <Link href="/" className="hover:text-dark-brown">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-cocoa/50" />
            <Link href="/experiences" className="hover:text-dark-brown">
              Workshops
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-cocoa/50" />
            <span className="text-dark-brown font-extrabold">{experience.title}</span>
            <ChevronRight className="h-3.5 w-3.5 text-cocoa/50" />
            <span className="text-terracotta font-extrabold">Checkout</span>
          </nav>

          <CheckoutForm session={session} experience={experience} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
