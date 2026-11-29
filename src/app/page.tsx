import React from "react";
import Image from "next/image";
import { Header } from "@/components/public/Header";
import { Footer } from "@/components/public/Footer";
import { WorkshopGallery } from "@/components/public/WorkshopGallery";
import { getPublishedExperiences } from "@/modules/experiences/experience-service";
import { Sparkles, Palette, Coffee } from "lucide-react";

export const revalidate = 60; // ISR cache revalidation

export default async function HomePage() {
  const workshops = await getPublishedExperiences();

  return (
    <div className="flex min-h-screen flex-col bg-cream text-dark-brown">
      <Header />

      <main className="flex-1">
        {/* ================= HERO / TAGLINE SECTION ================= */}
        <section className="relative overflow-hidden px-4 pt-10 pb-8 sm:px-6 sm:pt-14 sm:pb-12 text-center">
          {/* Subtle colorful decorative gradients matching the Clazy logo palette */}
          <div className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-pastel-pink/30 blur-3xl" />
          <div className="pointer-events-none absolute top-10 right-10 -z-10 h-48 w-48 rounded-full bg-cyan-100/30 blur-2xl" />

          <div className="mx-auto max-w-3xl">
            {/* Clazy Brand Emblem / Tag */}
            <div className="flex justify-center mb-5">
              <div className="relative inline-flex items-center gap-2 rounded-full border border-warm-beige bg-white/80 px-4 py-1.5 shadow-2xs backdrop-blur-sm">
                <Sparkles className="h-4 w-4 text-terracotta" />
                <span className="text-xs font-semibold tracking-wide text-dark-brown">
                  Haridwar • Dehradun • Rishikesh
                </span>
              </div>
            </div>

            {/* Main Tagline */}
            <h1 className="font-display text-4xl font-bold tracking-tight text-dark-brown sm:text-5xl md:text-6xl">
              Little moments.
              <br />
              <span className="text-terracotta italic font-normal">Colourful memories.</span>
            </h1>

            {/* Sub-tagline */}
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-brand-text-muted sm:text-lg">
              Guided clay painting workshops at cozy local cafés. Pick a handcrafted clay piece, paint with vibrant colours, sip coffee, and take your creation home.
            </p>

            {/* Quick Highlights Pill */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-dark-brown/70">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/60 px-3 py-1 border border-warm-beige/60">
                <Palette className="h-3.5 w-3.5 text-terracotta" />
                All materials provided
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/60 px-3 py-1 border border-warm-beige/60">
                <Coffee className="h-3.5 w-3.5 text-terracotta" />
                Complimentary café beverage
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/60 px-3 py-1 border border-warm-beige/60">
                ✨ No experience needed
              </span>
            </div>
          </div>
        </section>

        {/* ================= WORKSHOPS DIRECT SECTION ================= */}
        <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
          <div className="mb-6 text-center">
            <span className="font-handwritten text-2xl text-terracotta">Reserve your spot</span>
            <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-dark-brown sm:text-4xl">
              Available Workshops
            </h2>
          </div>

          <WorkshopGallery initialWorkshops={workshops} />
        </section>
      </main>

      <Footer />
    </div>
  );
}
