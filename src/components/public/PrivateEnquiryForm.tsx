"use client";

import React, { useState } from "react";
import { SUPPORTED_CITIES, ENQUIRY_TYPES } from "@/config/constants";
import { CheckCircle2, AlertCircle, Send, Loader2 } from "lucide-react";

export function PrivateEnquiryForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    eventType: ENQUIRY_TYPES[0] as string,
    city: SUPPORTED_CITIES[0] as string,
    preferredDate: "",
    estimatedParticipants: 15,
    additionalRequirements: "",
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      const response = await fetch("/api/v1/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          estimatedParticipants: Number(formData.estimatedParticipants) || undefined,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error?.message || "Failed to submit enquiry");
      }

      setSubmitted(true);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "An error occurred. Please try again.";
      setErrorMsg(message);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-3xl border border-warm-beige bg-white p-8 sm:p-12 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sage-green/20 text-[#405638]">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="mt-4 font-display text-2xl font-bold text-dark-brown">
          Enquiry Received!
        </h3>
        <p className="mt-2 text-sm text-brand-text-muted max-w-md mx-auto">
          Thank you for reaching out, {formData.name}. Our team will review your requirements and reach out via WhatsApp/Phone within 24 hours to coordinate details.
        </p>
        <div className="mt-6">
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="rounded-full bg-warm-beige px-6 py-2.5 text-xs font-semibold text-dark-brown hover:bg-warm-beige/80 transition-colors"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-warm-beige bg-white p-6 sm:p-10 shadow-sm"
    >
      <h3 className="font-display text-2xl font-bold tracking-tight text-dark-brown">
        Plan Your Experience
      </h3>
      <p className="mt-1 text-xs text-brand-text-muted">
        Fill out the details below and we will tailor the setup for your occasion.
      </p>

      {errorMsg && (
        <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#FADBD8]/40 border border-[#F1948A] p-3 text-xs text-[#922B21]">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="mt-6 space-y-4">
        {/* Name */}
        <div>
          <label className="block text-xs font-semibold text-dark-brown">
            Your Name *
          </label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="e.g. Priya Sharma"
            className="mt-1 w-full rounded-xl border border-warm-beige bg-cream/30 px-3.5 py-2.5 text-sm text-dark-brown placeholder:text-dark-brown/30 focus:border-terracotta focus:outline-none"
          />
        </div>

        {/* Contact Grid: Phone & Email */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-dark-brown">
              Phone / WhatsApp Number *
            </label>
            <input
              type="tel"
              required
              pattern="[6-9][0-9]{9}"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="10-digit mobile number"
              className="mt-1 w-full rounded-xl border border-warm-beige bg-cream/30 px-3.5 py-2.5 text-sm text-dark-brown placeholder:text-dark-brown/30 focus:border-terracotta focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-dark-brown">
              Email Address *
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="you@domain.com"
              className="mt-1 w-full rounded-xl border border-warm-beige bg-cream/30 px-3.5 py-2.5 text-sm text-dark-brown placeholder:text-dark-brown/30 focus:border-terracotta focus:outline-none"
            />
          </div>
        </div>

        {/* Event Type & City */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-dark-brown">
              Event Occasion *
            </label>
            <select
              value={formData.eventType}
              onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
              className="mt-1 w-full rounded-xl border border-warm-beige bg-cream/30 px-3.5 py-2.5 text-sm text-dark-brown focus:border-terracotta focus:outline-none"
            >
              {ENQUIRY_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-dark-brown">
              Preferred City *
            </label>
            <select
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              className="mt-1 w-full rounded-xl border border-warm-beige bg-cream/30 px-3.5 py-2.5 text-sm text-dark-brown focus:border-terracotta focus:outline-none"
            >
              {SUPPORTED_CITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Date & Participants */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-dark-brown">
              Preferred Date (Optional)
            </label>
            <input
              type="date"
              value={formData.preferredDate}
              onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
              className="mt-1 w-full rounded-xl border border-warm-beige bg-cream/30 px-3.5 py-2.5 text-sm text-dark-brown focus:border-terracotta focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-dark-brown">
              Approximate Guests / Participants
            </label>
            <input
              type="number"
              min="1"
              max="500"
              value={formData.estimatedParticipants}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  estimatedParticipants: parseInt(e.target.value) || 0,
                })
              }
              className="mt-1 w-full rounded-xl border border-warm-beige bg-cream/30 px-3.5 py-2.5 text-sm text-dark-brown focus:border-terracotta focus:outline-none"
            />
          </div>
        </div>

        {/* Additional requirements */}
        <div>
          <label className="block text-xs font-semibold text-dark-brown">
            Specific Requirements or Notes
          </label>
          <textarea
            rows={3}
            value={formData.additionalRequirements}
            onChange={(e) =>
              setFormData({ ...formData, additionalRequirements: e.target.value })
            }
            placeholder="Tell us about the venue, any special prompts, music, or timing..."
            className="mt-1 w-full rounded-xl border border-warm-beige bg-cream/30 px-3.5 py-2.5 text-sm text-dark-brown placeholder:text-dark-brown/30 focus:border-terracotta focus:outline-none resize-none"
          />
        </div>
      </div>

      <div className="mt-8">
        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-terracotta py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-terracotta/90 disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Send Enquiry
            </>
          )}
        </button>
        <p className="mt-2 text-center text-xs text-brand-text-muted">
          No advance payment required. We will discuss customized packages first.
        </p>
      </div>
    </form>
  );
}
