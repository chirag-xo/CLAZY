"use client";

import React, { useState } from "react";
import Link from "next/link";
import { formatAmount } from "@/lib/utils";
import { AvailabilityBadge } from "./AvailabilityBadge";
import { type SessionDetail } from "@/modules/experiences/experience-service";
import { MapPin, ArrowRight } from "lucide-react";

interface SessionPickerProps {
  sessions: SessionDetail[];
}

export function SessionPicker({ sessions }: SessionPickerProps) {
  const [selectedSessionId, setSelectedSessionId] = useState<string>(
    sessions.find((s) => s.availableSeats > 0)?.id || sessions[0]?.id || ""
  );

  const selectedSession = sessions.find((s) => s.id === selectedSessionId);
  const isAvailable = selectedSession && selectedSession.availableSeats > 0;

  return (
    <div className="rounded-3xl border border-warm-beige bg-white p-6 shadow-sm sm:p-8">
      <h3 className="font-display text-2xl font-bold tracking-tight text-dark-brown">
        Select Date & Time Slot
      </h3>
      <p className="mt-1 text-xs text-brand-text-muted">
        Sessions are hosted live with limited café seating.
      </p>

      {/* Sessions Radio / Card List */}
      <div className="mt-6 space-y-3">
        {sessions.map((session) => {
          const isSelected = session.id === selectedSessionId;
          const isSoldOut = session.availableSeats <= 0;
          const availabilityLabel =
            session.availableSeats <= 0
              ? "Sold Out"
              : session.availableSeats <= 4
              ? "Filling Fast"
              : "Available";

          return (
            <div
              key={session.id}
              onClick={() => setSelectedSessionId(session.id)}
              className={`relative cursor-pointer rounded-2xl border p-4 transition-all ${
                isSelected
                  ? "border-terracotta bg-terracotta/5 shadow-xs"
                  : "border-warm-beige hover:border-warm-beige/80 bg-cream/30"
              } ${isSoldOut ? "opacity-60" : ""}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-3">
                  <div
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all ${
                      isSelected
                        ? "border-terracotta bg-terracotta text-white"
                        : "border-dark-brown/30 bg-white"
                    }`}
                  >
                    {isSelected && <div className="h-2 w-2 rounded-full bg-white" />}
                  </div>

                  <div>
                    {/* Date */}
                    <div className="flex items-center gap-2 font-display text-base font-bold text-dark-brown">
                      <span>
                        {new Date(session.date).toLocaleDateString("en-IN", {
                          weekday: "short",
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                      <span>•</span>
                      <span className="font-normal font-sans text-sm">
                        {session.startTime.slice(0, 5)} – {session.endTime.slice(0, 5)}
                      </span>
                    </div>

                    {/* Venue & City */}
                    <div className="mt-1 flex items-center gap-1.5 text-xs text-brand-text-muted">
                      <MapPin className="h-3 w-3 text-terracotta shrink-0" />
                      <span>{session.venue.name}, {session.venue.city}</span>
                    </div>

                    {/* Price */}
                    <div className="mt-2 text-xs font-semibold text-dark-brown">
                      {formatAmount(session.priceInPaise)}
                      <span className="font-normal text-brand-text-muted"> /participant</span>
                    </div>
                  </div>
                </div>

                {/* Status Badge */}
                <AvailabilityBadge label={availabilityLabel} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Slot Summary & Checkout Action */}
      {selectedSession && (
        <div className="mt-6 border-t border-warm-beige pt-6">
          <div className="flex items-baseline justify-between mb-4">
            <div>
              <span className="text-xs text-brand-text-muted">Total Price (1 seat)</span>
              <div className="font-display text-2xl font-bold text-dark-brown">
                {formatAmount(selectedSession.priceInPaise)}
              </div>
            </div>
            <div className="text-right text-xs text-brand-text-muted">
              <span>{selectedSession.availableSeats} spots left</span>
            </div>
          </div>

          {isAvailable ? (
            <Link
              href={`/checkout/${selectedSession.id}`}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-terracotta py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-terracotta/90 hover:shadow-md"
            >
              Continue to Guest Checkout
              <ArrowRight className="h-4 w-4" />
            </Link>
          ) : (
            <button
              disabled
              className="w-full cursor-not-allowed rounded-full bg-warm-beige py-3.5 text-sm font-semibold text-brand-text-muted"
            >
              This Session is Sold Out
            </button>
          )}

          <p className="mt-3 text-center text-xs text-brand-text-muted">
            Instant booking confirmation • No account needed
          </p>
        </div>
      )}
    </div>
  );
}
