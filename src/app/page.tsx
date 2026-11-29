import React from "react";
import { Header } from "@/components/public/Header";
import { Footer } from "@/components/public/Footer";
import { WorkshopGallery } from "@/components/public/WorkshopGallery";
import { getPublishedExperiences } from "@/modules/experiences/experience-service";
import { Sparkles, Palette, Coffee, Heart } from "lucide-react";

export const revalidate = 60; // ISR cache revalidation

export default async function HomePage() {
  const workshops = await getPublishedExperiences();

  return (
    <div className="flex min-h-screen flex-col bg-white text-ink">
      <Header />

      <main className="flex-1">
        {/* ================= HERO / TAGLINE SECTION ================= */}
        <section className="relative overflow-hidden px-4 pt-12 pb-10 sm:px-6 sm:pt-16 sm:pb-14 text-center bg-white">
          {/* Subtle soft organic pastel shapes inspired by Bizyheart */}
          <div className="pointer-events-none absolute -top-20 left-1/2 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-[#FCE0EA]/40 blur-3xl" />
          <div className="pointer-events-none absolute top-12 right-12 -z-10 h-52 w-52 rounded-full bg-[#FFF1CC]/50 blur-3xl" />
          <div className="pointer-events-none absolute top-20 left-10 -z-10 h-44 w-44 rounded-full bg-[#E1EEFA]/40 blur-3xl" />

          <div className="mx-auto max-w-3xl">
            {/* Pill Tag - Bizyheart Butter Badge */}
            <div className="flex justify-center mb-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF1CC] px-4 py-1.5 border border-[#FED57D]/50 shadow-2xs">
                <Sparkles className="h-3.5 w-3.5 text-[#5C4510]" />
                <span className="text-xs font-extrabold tracking-wide text-[#5C4510]">
                  Haridwar • Dehradun • Rishikesh
                </span>
              </div>
            </div>

            {/* Main Tagline - Lilita One display font */}
            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-normal text-dark-brown tracking-normal leading-[1.08]">
              Little moments.
              <br />
              <span className="text-terracotta">Colourful memories.</span>
            </h1>

            {/* Sub-tagline */}
            <p className="mx-auto mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-cocoa font-medium">
              Guided clay painting workshops at cozy local cafés. Pick a handcrafted clay piece, paint with vibrant colours, sip coffee, and take your masterpiece home today.
            </p>

            {/* Quick Highlights Pills */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 text-xs font-bold text-dark-brown">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4E8DC] px-3.5 py-1.5">
                <Palette className="h-3.5 w-3.5 text-terracotta" />
                All materials provided
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E1EEFA] px-3.5 py-1.5 text-[#2C4D6F]">
                <Coffee className="h-3.5 w-3.5 text-[#2C4D6F]" />
                Café beverage included
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DDF0E4] px-3.5 py-1.5 text-[#2D6643]">
                <Heart className="h-3.5 w-3.5 text-[#2D6643]" />
                No experience needed
              </span>
            </div>
          </div>
        </section>

        {/* ================= WORKSHOPS DIRECT SECTION ================= */}
        <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
          <div className="mb-8 text-center">
            <span className="font-handwritten text-2xl text-terracotta">Paint it today, take it home today</span>
            <h2 className="mt-1 font-display text-3xl font-normal text-dark-brown sm:text-4xl">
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
