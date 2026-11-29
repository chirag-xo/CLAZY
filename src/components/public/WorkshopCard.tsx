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
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-warm-beige bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      {/* Poster Media */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-warm-beige">
        {workshop.posterUrl ? (
          <img
            src={workshop.posterUrl}
            alt={workshop.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-warm-beige text-dark-brown/40">
            Clazy Workshop
          </div>
        )}

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <span className="rounded-full bg-cream/90 px-2.5 py-1 text-xs font-semibold tracking-wide text-dark-brown shadow-sm backdrop-blur-sm">
            {workshop.city}
          </span>
          <AvailabilityBadge label={workshop.availabilityLabel} />
        </div>
      </div>

      {/* Content Container */}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center gap-2 text-xs font-medium text-terracotta">
          <span>{workshop.categoryName}</span>
        </div>

        <h3 className="font-display text-xl font-bold tracking-tight text-dark-brown group-hover:text-terracotta transition-colors">
          <Link href={`/experiences/${workshop.slug}`}>
            {workshop.title}
          </Link>
        </h3>

        <p className="mt-2 text-sm text-brand-text-muted line-clamp-2 leading-relaxed">
          {workshop.shortDescription}
        </p>

        {/* Schedule & Venue Meta */}
        <div className="mt-4 space-y-1.5 border-t border-warm-beige/60 pt-3 text-xs text-brand-text-muted">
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
        <div className="mt-5 flex items-center justify-between border-t border-warm-beige pt-4">
          <div>
            <span className="text-xs text-brand-text-muted block">Ticket</span>
            <span className="font-display text-lg font-bold text-dark-brown">
              {formatAmount(workshop.priceInPaise)}
              <span className="text-xs font-normal text-brand-text-muted"> /person</span>
            </span>
          </div>

          {isSoldOut ? (
            <span className="inline-flex items-center rounded-full bg-warm-beige px-4 py-2 text-xs font-semibold text-brand-text-muted cursor-not-allowed">
              Sold Out
            </span>
          ) : (
            <Link
              href={workshop.nextSessionId ? `/checkout/${workshop.nextSessionId}` : `/experiences/${workshop.slug}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-terracotta px-4 py-2 text-xs font-semibold tracking-wide text-white shadow-sm transition-all hover:bg-terracotta/90 hover:shadow"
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
