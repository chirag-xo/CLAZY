import React from "react";
import { Sparkles, CalendarCheck, Palette, Smile } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: Palette,
      title: "Choose your experience",
      description: "Explore our curated clay painting sessions in Haridwar, Dehradun, and Rishikesh.",
    },
    {
      number: "02",
      icon: CalendarCheck,
      title: "Pick date & seats",
      description: "Select your preferred café venue, time slot, and number of participants.",
    },
    {
      number: "03",
      icon: Sparkles,
      title: "Reserve in 2 minutes",
      description: "Fast guest checkout via UPI or card. Instant confirmation right to your screen.",
    },
    {
      number: "04",
      icon: Smile,
      title: "Show up & create",
      description: "We provide all clay products, paints, brushes, and aprons. Just bring yourself!",
    },
  ];

  return (
    <section id="how-it-works" className="border-y border-warm-beige bg-white/60 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <span className="font-handwritten text-2xl text-terracotta">Simple & seamless</span>
          <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-dark-brown sm:text-4xl">
            How Clazy Works
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm sm:text-base text-brand-text-muted">
            No accounts or memberships needed. Just four simple steps from your screen to a creative weekend.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="relative flex flex-col items-center rounded-2xl border border-warm-beige bg-cream/50 p-6 text-center transition-all hover:bg-cream"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-terracotta/10 text-terracotta">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-xs font-bold tracking-widest text-terracotta uppercase">
                  Step {step.number}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-dark-brown">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-brand-text-muted">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
