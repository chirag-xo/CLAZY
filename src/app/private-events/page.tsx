import React from "react";
import { Header } from "@/components/public/Header";
import { Footer } from "@/components/public/Footer";
import { PrivateEnquiryForm } from "@/components/public/PrivateEnquiryForm";
import { Users, Coffee, PartyPopper, CheckCircle2, Heart } from "lucide-react";

export const metadata = {
  title: "Private Workshops & Events | Clazy",
  description:
    "Host a private clay painting workshop for birthdays, corporate retreats, couple dates, or café pop-ups across Haridwar, Dehradun, and Rishikesh.",
};

export default function PrivateEventsPage() {
  const offerings = [
    {
      icon: PartyPopper,
      title: "Birthdays & Celebrations",
      description: "Celebrate milestones with hands-on art. Every guest leaves with a personalised keepsake.",
    },
    {
      icon: Users,
      title: "Corporate Team Offsites",
      description: "A restorative break from screens that fosters genuine conversations and team camaraderie.",
    },
    {
      icon: Coffee,
      title: "Café & Venue Collaborations",
      description: "We partner with vibrant cafés to activate weekend tables with high-engagement creative workshops.",
    },
    {
      icon: Heart,
      title: "Curated Couple Sessions",
      description: "Intimate, relaxed date experiences designed around creativity and shared moments.",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />

      <main className="flex-1 py-12 sm:py-16 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left Column: Info & Use Cases */}
            <div className="lg:col-span-6 space-y-8">
              <div>
                <span className="font-handwritten text-2xl text-terracotta">Customized for your group</span>
                <h1 className="mt-1 font-display text-4xl font-bold tracking-tight text-dark-brown sm:text-5xl">
                  Host a Private Clazy Event
                </h1>
                <p className="mt-4 text-base leading-relaxed text-brand-text-muted">
                  Whether you are planning a corporate retreat in Rishikesh, a café collaboration in Dehradun, or a birthday party in Haridwar — we provide everything needed for a magical workshop.
                </p>
              </div>

              {/* Offerings list */}
              <div className="space-y-4">
                {offerings.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={idx}
                      className="flex items-start gap-4 rounded-2xl border border-warm-beige bg-white/60 p-4"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-terracotta/10 text-terracotta">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-display text-base font-bold text-dark-brown">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-brand-text-muted">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Inclusions summary */}
              <div className="rounded-2xl border border-warm-beige bg-warm-beige/30 p-6 text-xs text-brand-text-muted space-y-2">
                <span className="font-semibold text-dark-brown text-sm block">
                  What we bring to your event:
                </span>
                <p className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-terracotta shrink-0" />
                  Premium handcrafted clay products for every guest
                </p>
                <p className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-terracotta shrink-0" />
                  All acrylic paints, brushes, palettes, and protective aprons
                </p>
                <p className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-terracotta shrink-0" />
                  Dedicated host and artist to guide the session step-by-step
                </p>
                <p className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-terracotta shrink-0" />
                  Artwork boxes so participants take their creations home securely
                </p>
              </div>
            </div>

            {/* Right Column: Interactive Enquiry Form */}
            <div className="lg:col-span-6">
              <PrivateEnquiryForm />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
