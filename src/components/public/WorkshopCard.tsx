import React from "react";
import Link from "next/link";
import { formatAmount } from "@/lib/utils";
import { AvailabilityBadge } from "./AvailabilityBadge";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import { type ExperienceListItem } from "@/modules/experiences/experience-service";

interface WorkshopCardProps {
  workshop: ExperienceListItem;
}

export function WorkshopCard({ workshop }: WorkshopCardProps) {
  const isSoldOut = workshop.availabilityLabel === "Sold Out";

  return (
    <article className="bh-shadow group flex flex-col overflow-hidden rounded-3xl border border-[#E9DCD0] bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
      {/* Poster Media */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F4E8DC]">
        {workshop.posterUrl ? (
          <img
            src={workshop.posterUrl}
            alt={workshop.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#F4E8DC] text-cocoa">
            Clazy Workshop
          </div>
        )}

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-extrabold tracking-wide text-dark-brown shadow-xs backdrop-blur-sm">
            {workshop.city}
          </span>
          <AvailabilityBadge label={workshop.availabilityLabel} />
        </div>
      </div>

      {/* Content Container */}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-2 flex items-center gap-2">
          <span className="rounded-full bg-[#ECE8FA] px-2.5 py-0.5 text-xs font-bold text-[#5B4A8A]">
            {workshop.categoryName}
          </span>
        </div>

        <h3 className="font-display text-2xl font-normal tracking-tight text-dark-brown group-hover:text-terracotta transition-colors">
          <Link href={`/experiences/${workshop.slug}`}>
            {workshop.title}
          </Link>
        </h3>

        <p className="mt-2 text-sm text-cocoa font-medium line-clamp-2 leading-relaxed">
          {workshop.shortDescription}
        </p>

        {/* Schedule & Venue Meta */}
        <div className="mt-4 space-y-1.5 border-t border-[#E9DCD0]/70 pt-3 text-xs text-ink font-semibold">
          {workshop.nextSessionDate && (
            <div className="flex items-center gap-2">
              <Calendar className="h-3.5 w-3.5 text-terracotta shrink-0" />
              <span>
                {new Date(workshop.nextSessionDate).toLocaleDateString("en-IN", {
                  weekday: "short",
                  month: "short",
                  day: "numeric",
                })}
                {workshop.nextSessionTime && ` • ${workshop.nextSessionTime.slice(0, 5)}`}
              </span>
            </div>
          )}

          {workshop.venueName && (
            <div className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-terracotta shrink-0" />
              <span className="truncate">{workshop.venueName}, {workshop.city}</span>
            </div>
          )}
        </div>

        {/* Price & CTA */}
        <div className="mt-5 flex items-center justify-between border-t border-[#E9DCD0] pt-4">
          <div>
            <span className="text-xs text-cocoa block font-medium">Ticket</span>
            <span className="font-display text-2xl font-normal text-dark-brown">
              {formatAmount(workshop.priceInPaise)}
              <span className="font-sans text-xs font-bold text-cocoa"> /person</span>
            </span>
          </div>

          {isSoldOut ? (
            <span className="inline-flex items-center rounded-full bg-[#F4E8DC] px-5 py-2.5 text-xs font-extrabold text-cocoa cursor-not-allowed">
              Sold Out
            </span>
          ) : (
            <Link
              href={workshop.nextSessionId ? `/checkout/${workshop.nextSessionId}` : `/experiences/${workshop.slug}`}
              className="bh-btn-shadow inline-flex items-center gap-1.5 rounded-full bg-terracotta px-5 py-2.5 text-xs font-extrabold tracking-wide text-white transition-all hover:bg-clay-hover hover:scale-[1.02] active:scale-[0.98]"
            >
              Book Now
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
