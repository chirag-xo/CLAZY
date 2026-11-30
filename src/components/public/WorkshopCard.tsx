import React from "react";
import Link from "next/link";
import { formatAmount } from "@/lib/utils";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import { type ExperienceListItem } from "@/modules/experiences/experience-service";

interface WorkshopCardProps {
  workshop: ExperienceListItem;
}

export function WorkshopCard({ workshop }: WorkshopCardProps) {
  const isSoldOut = workshop.availabilityLabel === "Sold Out";
  const checkoutHref = workshop.nextSessionId
    ? `/checkout/${workshop.nextSessionId}`
    : `/experiences/${workshop.slug}`;

  return (
    <article className="bh-shadow group flex flex-col overflow-hidden rounded-3xl border border-[#E9DCD0] bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
      {/* Full Vertical Poster (Exact 4:5 ratio) */}
      <Link href={checkoutHref} className="relative aspect-[4/5] w-full overflow-hidden bg-[#F4E8DC] block">
        {workshop.posterUrl ? (
          <img
            src={workshop.posterUrl}
            alt={workshop.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#F4E8DC] text-cocoa font-bold">
            Clazy Workshop
          </div>
        )}
      </Link>

      {/* Clean & Minimal Content Below Poster */}
      <div className="flex flex-1 flex-col p-4 sm:p-6 justify-between">
        <div>
          <h3 className="font-display text-xl sm:text-2xl font-normal tracking-tight text-dark-brown group-hover:text-terracotta transition-colors leading-snug">
            <Link href={checkoutHref} className="hover:underline">
              {workshop.title}
            </Link>
          </h3>

          {/* Quick Schedule & Venue Meta */}
          <div className="mt-2.5 sm:mt-3 flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-xs font-bold text-cocoa">
            {workshop.nextSessionDate && (
              <div className="flex items-center gap-1.5">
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
              <div className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-terracotta shrink-0" />
                <span className="truncate max-w-[200px] sm:max-w-none">{workshop.venueName}, {workshop.city}</span>
              </div>
            )}
          </div>
        </div>

        {/* Price & Book CTA */}
        <div className="mt-4 sm:mt-5 flex items-center justify-between border-t border-[#E9DCD0] pt-3.5 sm:pt-4">
          <div>
            <span className="text-[10px] sm:text-[11px] font-bold text-cocoa block uppercase tracking-wider">Pass</span>
            <span className="font-display text-xl sm:text-2xl font-normal text-dark-brown">
              {formatAmount(workshop.priceInPaise)}
              <span className="font-sans text-[11px] sm:text-xs font-bold text-cocoa"> /person</span>
            </span>
          </div>

          {isSoldOut ? (
            <span className="inline-flex items-center rounded-full bg-[#F4E8DC] px-4 py-2 sm:px-5 sm:py-2.5 text-xs font-extrabold text-cocoa cursor-not-allowed">
              Sold Out
            </span>
          ) : (
            <Link
              href={checkoutHref}
              className="bh-btn-shadow inline-flex items-center justify-center gap-1.5 rounded-full bg-terracotta px-5 py-2.5 sm:px-6 sm:py-2.5 min-h-[42px] text-xs sm:text-sm font-extrabold tracking-wide text-white transition-all hover:bg-clay-hover hover:scale-[1.02] active:scale-95"
            >
              Book Now
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
