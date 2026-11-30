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
      <div className="mb-8 sm:mb-10 flex items-center justify-start sm:justify-center gap-2 sm:gap-3 overflow-x-auto no-scrollbar py-1.5 -mx-4 px-4 sm:mx-0 sm:px-0">
        {CITIES.map((city) => {
          const isActive = selectedCity === city;
          return (
            <button
              key={city}
              type="button"
              onClick={() => setSelectedCity(city)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 sm:px-5 sm:py-2 text-xs sm:text-sm font-extrabold transition-all duration-150 active:scale-95 whitespace-nowrap ${
                isActive
                  ? "bg-dark-brown text-white shadow-sm scale-[1.02]"
                  : "bg-[#F4E8DC] text-dark-brown hover:bg-[#E9DCD0]"
              }`}
            >
              {city !== "All" && <MapPin className="h-3.5 w-3.5" />}
              {city === "All" ? "All Cities" : city}
            </button>
          );
        })}
      </div>

      {/* Workshop Grid */}
      {filteredWorkshops.length > 0 ? (
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredWorkshops.map((workshop) => (
            <WorkshopCard key={workshop.id} workshop={workshop} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-[#E9DCD0] bg-[#FDFBF7] p-12 text-center bh-shadow-sm">
          <Sparkles className="mx-auto h-8 w-8 text-terracotta/60 mb-3" />
          <h3 className="font-display text-xl font-normal text-dark-brown">
            No workshops scheduled in {selectedCity} right now
          </h3>
          <p className="mt-1 text-sm text-cocoa font-medium">
            New weekend sessions drop every Tuesday. Want to host a private event instead?
          </p>
          <div className="mt-5">
            <Link
              href="/private-events"
              className="bh-btn-shadow inline-flex items-center gap-1.5 rounded-full bg-terracotta px-6 py-2.5 text-xs font-extrabold text-white hover:bg-clay-hover"
            >
              Enquire for Private Event
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
