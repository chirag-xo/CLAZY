import React from "react";
import Link from "next/link";
import { Header } from "@/components/public/Header";
import { Footer } from "@/components/public/Footer";
import { WorkshopCard } from "@/components/public/WorkshopCard";
import { getPublishedExperiences } from "@/modules/experiences/experience-service";
import { SUPPORTED_CITIES } from "@/config/constants";
import { Sparkles, MapPin } from "lucide-react";

interface ExperiencesPageProps {
  searchParams: Promise<{ city?: string }>;
}

export default async function ExperiencesPage({ searchParams }: ExperiencesPageProps) {
  const { city } = await searchParams;
  const currentCity = city || "All";
  const workshops = await getPublishedExperiences({ city: currentCity === "All" ? undefined : currentCity });

  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <Header />

      <main className="flex-1 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Header & Title */}
          <div className="max-w-2xl">
            <span className="font-handwritten text-2xl text-terracotta">Handcrafted sessions</span>
            <h1 className="mt-1 font-display text-4xl font-bold tracking-tight text-dark-brown sm:text-5xl">
              Upcoming Workshops
            </h1>
            <p className="mt-3 text-base text-brand-text-muted">
              Select a workshop below to view available time slots, café venue details, and reserve your seats.
            </p>
          </div>

          {/* City Filter Tabs */}
          <div className="mt-8 flex flex-wrap items-center gap-2 border-b border-warm-beige pb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-dark-brown/60 mr-2 flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-terracotta" /> City:
            </span>

            <Link
              href="/experiences"
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                currentCity === "All"
                  ? "bg-terracotta text-white shadow-xs"
                  : "bg-white text-dark-brown hover:bg-warm-beige/40 border border-warm-beige"
              }`}
            >
              All Cities
            </Link>

            {SUPPORTED_CITIES.map((cityName) => (
              <Link
                key={cityName}
                href={`/experiences?city=${cityName}`}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  currentCity.toLowerCase() === cityName.toLowerCase()
                    ? "bg-terracotta text-white shadow-xs"
                    : "bg-white text-dark-brown hover:bg-warm-beige/40 border border-warm-beige"
                }`}
              >
                {cityName}
              </Link>
            ))}
          </div>

          {/* Workshops Grid */}
          {workshops.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {workshops.map((workshop) => (
                <WorkshopCard key={workshop.id} workshop={workshop} />
              ))}
            </div>
          ) : (
            <div className="mt-16 rounded-3xl border border-warm-beige bg-white/60 p-12 text-center">
              <Sparkles className="mx-auto h-8 w-8 text-terracotta/60" />
              <h3 className="mt-4 font-display text-xl font-bold text-dark-brown">
                No workshops currently in {currentCity}
              </h3>
              <p className="mt-2 text-sm text-brand-text-muted">
                We announce new dates every Tuesday. Check back soon or host a private event!
              </p>
              <div className="mt-6">
                <Link
                  href="/experiences"
                  className="rounded-full bg-warm-beige px-5 py-2 text-xs font-semibold text-dark-brown hover:bg-warm-beige/80 transition-colors"
                >
                  View All Locations
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
