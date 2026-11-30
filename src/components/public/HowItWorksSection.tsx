import React from "react";
import Image from "next/image";
import { CalendarCheck, Palette, Coffee, Sparkles } from "lucide-react";

export function HowItWorksSection() {
  const steps = [
    {
      step: "01",
      title: "Book your session",
      desc: "Pick your city and favorite café workshop. Reserve your seats online in just 60 seconds.",
      highlight: "Instant confirmation",
      bg: "bg-[#FCE0EA]/85 hover:bg-[#FCE0EA]",
      icon: <CalendarCheck className="h-6 w-6 text-[#D86F8F]" />,
    },
    {
      step: "02",
      title: "Pick your clay piece",
      desc: "At the café, choose your favorite handcrafted bisque clay item — mugs, trinket trays, or planters.",
      highlight: "All pieces handcrafted",
      bg: "bg-[#ECE8FA]/90 hover:bg-[#ECE8FA]",
      icon: <Palette className="h-6 w-6 text-[#6332D0]" />,
    },
    {
      step: "03",
      title: "Paint & sip coffee",
      desc: "Use vibrant acrylic colours, brushes, and guided prompts while sipping your complimentary beverage.",
      highlight: "Café drink included",
      bg: "bg-[#E1EEFA]/90 hover:bg-[#E1EEFA]",
      icon: <Coffee className="h-6 w-6 text-[#2C4D6F]" />,
    },
    {
      step: "04",
      title: "Take it home today",
      desc: "Your piece quick-dries and gets sealed with gloss varnish. Walk out with your masterpiece today!",
      highlight: "No kiln waiting",
      bg: "bg-[#FFF1CC]/90 hover:bg-[#FFF1CC]",
      icon: <Sparkles className="h-6 w-6 text-[#7A5A1E]" />,
    },
  ];

  return (
    <section className="relative mx-auto max-w-6xl px-4 pt-4 pb-20 sm:px-6">
      {/* Outer gutter crayon accents (well away from cards and text) */}
      <div className="pointer-events-none absolute -left-2 sm:-left-4 lg:-left-7 top-1/2 -translate-y-1/2 rotate-6 select-none opacity-90 z-10 hidden sm:block">
        <Image
          src="/stickers/crayon-green-dino.png"
          alt=""
          width={95}
          height={95}
          className="h-12 w-auto sm:h-16 lg:h-20 object-contain drop-shadow-2xs"
        />
      </div>

      <div className="pointer-events-none absolute -right-2 sm:-right-4 lg:-right-7 top-1/2 -translate-y-1/2 -rotate-12 select-none opacity-95 z-10 hidden sm:block">
        <Image
          src="/stickers/crayon-blue-flower.png"
          alt=""
          width={90}
          height={90}
          className="h-11 w-auto sm:h-16 lg:h-18 object-contain drop-shadow-2xs"
        />
      </div>

      {/* Playful Headline */}
      <div className="relative text-center mb-10 z-10">
        <span className="font-handwritten text-2xl text-terracotta block mb-1">
          Easy as 1, 2, 3, 4
        </span>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal text-dark-brown tracking-normal">
          How it works
        </h2>
        <p className="mt-3 text-sm sm:text-base font-semibold text-cocoa">
          No prior art experience needed. Just show up, relax, and create!
        </p>
      </div>

      {/* 4 Pastel Step Cards: Horizontal snap carousel on mobile, 4-col grid on desktop */}
      <div className="relative flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0 pb-3 sm:pb-0 z-10">
        {steps.map((item) => (
          <div
            key={item.step}
            className={`w-[80vw] max-w-[280px] shrink-0 snap-center sm:w-auto rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1.5 hover:shadow-md ${item.bg}`}
          >
            <div>
              {/* Header: Step Number & Icon */}
              <div className="flex items-center justify-between mb-4 sm:mb-5">
                <span className="font-display text-base sm:text-lg font-normal bg-white/80 text-dark-brown px-3 py-1 rounded-full shadow-2xs">
                  Step {item.step}
                </span>
                <div className="rounded-full bg-white/70 p-2 shadow-2xs">
                  {item.icon}
                </div>
              </div>

              {/* Title */}
              <h3 className="font-display text-xl sm:text-2xl font-normal text-dark-brown mb-2">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-xs sm:text-sm font-semibold leading-relaxed text-ink/90">
                {item.desc}
              </p>
            </div>

            {/* Footer Highlight Perk */}
            <div className="mt-5 sm:mt-7 pt-3 border-t border-dark-brown/10">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-dark-brown">
                <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
                {item.highlight}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile Swipe Hint */}
      <div className="mt-2 text-center text-[11px] font-bold text-cocoa sm:hidden">
        Swipe across steps →
      </div>
    </section>
  );
}
