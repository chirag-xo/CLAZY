import React from "react";
import Link from "next/link";
import { Header } from "@/components/public/Header";
import { Footer } from "@/components/public/Footer";
import { WorkshopCard } from "@/components/public/WorkshopCard";
import { HowItWorks } from "@/components/public/HowItWorks";
import { getPublishedExperiences } from "@/modules/experiences/experience-service";
import { Sparkles, ArrowRight, Users, PartyPopper, Coffee, Heart } from "lucide-react";

export const revalidate = 60; // ISR cache revalidation

export default async function HomePage() {
  const upcomingWorkshops = await getPublishedExperiences();

  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <Header />

      <main className="flex-1">
        {/* ================= HERO SECTION ================= */}
        <section className="relative overflow-hidden px-4 pt-12 pb-16 sm:px-6 sm:pt-20 sm:pb-24 lg:pt-24">
          {/* Subtle decorative background blobs */}
          <div className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-pastel-pink/40 blur-3xl" />
          <div className="pointer-events-none absolute top-1/3 -right-20 -z-10 h-72 w-72 rounded-full bg-butter-yellow/30 blur-2xl" />

          <div className="mx-auto max-w-4xl text-center">
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 rounded-full border border-warm-beige bg-white/80 px-4 py-1.5 shadow-xs backdrop-blur-sm">
              <Sparkles className="h-4 w-4 text-terracotta" />
              <span className="text-xs font-semibold tracking-wide text-dark-brown">
                Haridwar • Dehradun • Rishikesh
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-dark-brown sm:text-6xl md:text-7xl">
              Little moments.
              <br />
              <span className="text-terracotta italic font-normal">Colourful memories.</span>
            </h1>

            {/* Subheading */}
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-brand-text-muted sm:text-lg">
              Discover guided clay painting workshops at cozy local cafés. Meet new friends, paint handcrafted clay pieces, sip coffee, and take your masterpiece home.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <Link
                href="/experiences"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-8 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-terracotta/90 hover:shadow-md sm:w-auto"
              >
                Explore Upcoming Workshops
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/private-events"
                className="flex w-full items-center justify-center rounded-full border-2 border-dark-brown/20 bg-transparent px-8 py-3.5 text-sm font-semibold text-dark-brown transition-colors hover:bg-warm-beige/40 sm:w-auto"
              >
                Host a Private Event
              </Link>
            </div>

            {/* Trust badges */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-xs text-brand-text-muted">
              <span className="flex items-center gap-1.5">
                ✨ No experience needed
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                🎨 All materials & apron provided
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                ☕ Complimentary café beverage
              </span>
            </div>
          </div>
        </section>

        {/* ================= UPCOMING EXPERIENCES SECTION ================= */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="font-handwritten text-2xl text-terracotta">Reserve your spot</span>
              <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-dark-brown sm:text-4xl">
                Upcoming Experiences
              </h2>
            </div>
            <Link
              href="/experiences"
              className="inline-flex items-center gap-1 text-sm font-semibold text-terracotta hover:text-terracotta/80 transition-colors"
            >
              View all dates & cities
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {upcomingWorkshops.slice(0, 3).map((workshop) => (
              <WorkshopCard key={workshop.id} workshop={workshop} />
            ))}
          </div>
        </section>

        {/* ================= HOW IT WORKS ================= */}
        <HowItWorks />

        {/* ================= PRIVATE EVENTS BANNER ================= */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="overflow-hidden rounded-3xl border border-warm-beige bg-gradient-to-br from-warm-beige/60 via-cream to-pastel-pink/30 p-8 sm:p-12 lg:p-16">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
              <div>
                <span className="font-handwritten text-2xl text-terracotta">Custom & intimate</span>
                <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-dark-brown sm:text-4xl">
                  Host a Private Clazy Workshop
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-brand-text-muted">
                  Planning a birthday party, couple celebration, corporate team retreat, or café pop-up? We bring the full clay painting setup, hosts, and creative materials to your location.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3 text-xs font-medium text-dark-brown">
                  <div className="flex items-center gap-2 rounded-xl bg-white/70 p-2.5">
                    <PartyPopper className="h-4 w-4 text-terracotta" />
                    <span>Birthday Celebrations</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl bg-white/70 p-2.5">
                    <Users className="h-4 w-4 text-terracotta" />
                    <span>Corporate Retreats</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl bg-white/70 p-2.5">
                    <Coffee className="h-4 w-4 text-terracotta" />
                    <span>Café Collaborations</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl bg-white/70 p-2.5">
                    <Heart className="h-4 w-4 text-terracotta" />
                    <span>Intimate Dates</span>
                  </div>
                </div>

                <div className="mt-8">
                  <Link
                    href="/private-events"
                    className="inline-flex items-center gap-2 rounded-full bg-dark-brown px-7 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-dark-brown/90"
                  >
                    Enquire for Private Event
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1000&q=80"
                  alt="Private clay painting workshop"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ================= ABOUT CLAZY SECTION ================= */}
        <section id="about" className="border-t border-warm-beige bg-white/40 py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <span className="font-handwritten text-2xl text-terracotta">Our philosophy</span>
            <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-dark-brown sm:text-4xl">
              Crafted for Connection
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-brand-text-muted">
              In a digital world running on screens, notifications, and busy routines, Clazy was born to offer a mindful pause. We believe in the tactile joy of holding clay, picking up a paintbrush, chatting with someone next to you, and making something uniquely yours.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
