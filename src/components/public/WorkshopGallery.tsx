"use client";

import React, { useState } from "react";
import { type ExperienceListItem } from "@/modules/experiences/experience-service";
import { WorkshopCard } from "./WorkshopCard";
import { MapPin, Sparkles } from "lucide-react";
import Link from "next/link";

interface WorkshopGalleryProps {
  initialWorkshops: ExperienceListItem[];
}

const CITIES = ["All", "Haridwar", "Dehradun", "Rishikesh"] as const;

export function WorkshopGallery({ initialWorkshops }: WorkshopGalleryProps) {
  const [selectedCity, setSelectedCity] = useState<string>("All");

  const filteredWorkshops =
    selectedCity === "All"
      ? initialWorkshops
      : initialWorkshops.filter(
          (w) => w.city?.toLowerCase() === selectedCity.toLowerCase()
        );

  return (
    <div id="workshops" className="scroll-mt-20">
      {/* City Filter Pills */}
      <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
        {CITIES.map((city) => {
          const isActive = selectedCity === city;
          return (
            <button
              key={city}
              type="button"
              onClick={() => setSelectedCity(city)}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all ${
                isActive
                  ? "bg-dark-brown text-white shadow-sm"
                  : "border border-warm-beige bg-white/80 text-dark-brown/80 hover:bg-white hover:text-dark-brown"
              }`}
            >
              {city !== "All" && <MapPin className="h-3 w-3" />}
              {city === "All" ? "All Cities" : city}
            </button>
          );
        })}
      </div>

      {/* Workshop Grid */}
      {filteredWorkshops.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredWorkshops.map((workshop) => (
            <WorkshopCard key={workshop.id} workshop={workshop} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-warm-beige bg-white/60 p-12 text-center">
          <Sparkles className="mx-auto h-8 w-8 text-terracotta/60 mb-3" />
          <h3 className="font-display text-lg font-bold text-dark-brown">
            No workshops scheduled in {selectedCity} right now
          </h3>
          <p className="mt-1 text-sm text-brand-text-muted">
            New weekend sessions drop every Tuesday. Want to host a private event instead?
          </p>
          <div className="mt-5">
            <Link
              href="/private-events"
              className="inline-flex items-center gap-1.5 rounded-full bg-terracotta px-5 py-2 text-xs font-semibold text-white shadow-xs hover:bg-terracotta/90"
            >
              Enquire for Private Event
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
