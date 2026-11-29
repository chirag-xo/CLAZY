import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/public/Header";
import { Footer } from "@/components/public/Footer";
import { SessionPicker } from "@/components/public/SessionPicker";
import { getExperienceBySlug } from "@/modules/experiences/experience-service";
import { formatAmount } from "@/lib/utils";
import {
  MapPin,
  CheckCircle2,
  ExternalLink,
  ChevronRight,
  Sparkles,
  HelpCircle,
  ShieldCheck,
} from "lucide-react";

interface WorkshopDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: WorkshopDetailPageProps) {
  const { slug } = await params;
  const experience = await getExperienceBySlug(slug);
  if (!experience) return { title: "Workshop Not Found" };

  return {
    title: experience.seoTitle || `${experience.title} | Clazy`,
    description: experience.seoDescription || experience.shortDescription,
  };
}

export default async function WorkshopDetailPage({ params }: WorkshopDetailPageProps) {
  const { slug } = await params;
  const experience = await getExperienceBySlug(slug);

  if (!experience) {
    notFound();
  }

  const primaryVenue = experience.sessions[0]?.venue;
  const lowestPrice = Math.min(...experience.sessions.map((s) => s.priceInPaise));

  return (
    <div className="flex min-h-screen flex-col bg-white pb-20 md:pb-0">
      <Header />

      <main className="flex-1 py-8 sm:py-12 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Breadcrumb Navigation */}
          <nav className="mb-6 flex items-center gap-1.5 text-xs text-brand-text-muted">
            <Link href="/" className="hover:text-terracotta">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/experiences" className="hover:text-terracotta">
              Workshops
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-dark-brown font-medium truncate max-w-xs">
              {experience.title}
            </span>
          </nav>

          {/* Grid Layout: Left Content, Right Session Picker */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Column: Details, Inclusions, FAQs */}
            <div className="lg:col-span-7 space-y-10">
              {/* Header Title Section */}
              <div>
                <span className="inline-block rounded-full bg-terracotta/10 px-3 py-1 text-xs font-semibold tracking-wide text-terracotta">
                  {experience.categoryName}
                </span>
                <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-dark-brown sm:text-4xl lg:text-5xl">
                  {experience.title}
                </h1>
                <p className="mt-4 text-base leading-relaxed text-brand-text-muted">
                  {experience.shortDescription}
                </p>
              </div>

              {/* Media Gallery / Poster */}
              <div className="overflow-hidden rounded-3xl border border-warm-beige bg-warm-beige shadow-sm">
                <div className="relative aspect-[16/10] w-full">
                  <img
                    src={experience.posterUrl || "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=1200&q=80"}
                    alt={experience.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              {/* What Participants Will Experience (Detailed Description) */}
              <section className="space-y-4">
                <h2 className="font-display text-2xl font-bold tracking-tight text-dark-brown">
                  The Experience
                </h2>
                <div className="prose prose-stone text-sm leading-relaxed text-brand-text-muted whitespace-pre-line">
                  {experience.description}
                </div>
              </section>

              {/* Inclusions (What is included) */}
              {experience.inclusions.length > 0 && (
                <section className="rounded-3xl border border-warm-beige bg-white/70 p-6 sm:p-8">
                  <h3 className="font-display text-xl font-bold text-dark-brown flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-terracotta" />
                    What is Included in Your Ticket
                  </h3>
                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {experience.inclusions.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-dark-brown">
                        <CheckCircle2 className="h-4 w-4 text-terracotta shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  {experience.ageGuidelines && (
                    <div className="mt-6 border-t border-warm-beige pt-4 text-xs text-brand-text-muted">
                      <span className="font-semibold text-dark-brown">Age guidelines: </span>
                      {experience.ageGuidelines}
                    </div>
                  )}
                </section>
              )}

              {/* Venue Information */}
              {primaryVenue && (
                <section className="rounded-3xl border border-warm-beige bg-white/70 p-6 sm:p-8">
                  <h3 className="font-display text-xl font-bold text-dark-brown flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-terracotta" />
                    Venue Details
                  </h3>
                  <div className="mt-4">
                    <h4 className="font-semibold text-dark-brown text-base">
                      {primaryVenue.name}
                    </h4>
                    <p className="mt-1 text-xs text-brand-text-muted">
                      {primaryVenue.address}, {primaryVenue.city}
                    </p>
                    {primaryVenue.mapsLink && (
                      <a
                        href={primaryVenue.mapsLink}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta hover:underline"
                      >
                        View on Google Maps
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </section>
              )}

              {/* FAQs */}
              {experience.faqs.length > 0 && (
                <section className="space-y-4">
                  <h3 className="font-display text-xl font-bold text-dark-brown flex items-center gap-2">
                    <HelpCircle className="h-5 w-5 text-terracotta" />
                    Frequently Asked Questions
                  </h3>
                  <div className="space-y-3">
                    {experience.faqs.map((faq, idx) => (
                      <div
                        key={idx}
                        className="rounded-2xl border border-warm-beige bg-white/60 p-4"
                      >
                        <h4 className="font-display text-sm font-bold text-dark-brown">
                          {faq.question}
                        </h4>
                        <p className="mt-1.5 text-xs text-brand-text-muted leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Cancellation Policy */}
              {experience.cancellationPolicy && (
                <section className="rounded-2xl border border-warm-beige/80 bg-warm-beige/30 p-5 text-xs text-brand-text-muted">
                  <div className="flex items-center gap-2 font-semibold text-dark-brown mb-1.5">
                    <ShieldCheck className="h-4 w-4 text-terracotta" />
                    Cancellation & Refund Policy
                  </div>
                  <p className="leading-relaxed">{experience.cancellationPolicy}</p>
                </section>
              )}
            </div>

            {/* Right Column: Sticky Session Picker */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-24">
                <SessionPicker
                  sessions={experience.sessions}
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Sticky Mobile Bottom CTA Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-warm-beige bg-white/95 px-4 py-3 backdrop-blur-md md:hidden">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs text-brand-text-muted block">From</span>
            <span className="font-display text-lg font-bold text-dark-brown">
              {formatAmount(lowestPrice)}
              <span className="text-xs font-normal text-brand-text-muted"> /seat</span>
            </span>
          </div>

          <Link
            href={`/checkout/${experience.sessions[0]?.id || ""}`}
            className="rounded-full bg-terracotta px-6 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-terracotta/90"
          >
            Select Slot & Book
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  );
}
