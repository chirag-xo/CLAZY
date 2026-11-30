import React from "react";
import Image from "next/image";
import { Header } from "@/components/public/Header";
import { Footer } from "@/components/public/Footer";
import { WorkshopGallery } from "@/components/public/WorkshopGallery";
import { HowItWorksSection } from "@/components/public/HowItWorksSection";
import { getPublishedExperiences } from "@/modules/experiences/experience-service";
import { Palette, Coffee, Heart } from "lucide-react";

export const revalidate = 60; // ISR cache revalidation

export default async function HomePage() {
  const workshops = await getPublishedExperiences();

  return (
    <div className="relative flex min-h-screen flex-col bg-white text-ink overflow-x-hidden">
      <Header />

      <main className="flex-1">
        {/* ================= HERO / TAGLINE SECTION ================= */}
        <section className="relative overflow-hidden px-4 pt-1 sm:pt-4 pb-8 sm:pb-12 text-center bg-white">
          {/* Subtle soft organic pastel shapes */}
          <div className="pointer-events-none absolute -top-16 left-1/2 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-[#FCE0EA]/30 blur-3xl" />
          <div className="pointer-events-none absolute top-12 right-12 -z-10 h-52 w-52 rounded-full bg-[#FFF1CC]/40 blur-3xl" />
          <div className="pointer-events-none absolute top-16 left-10 -z-10 h-44 w-44 rounded-full bg-[#E1EEFA]/30 blur-3xl" />

          {/* CRAYON DRAWINGS: Hero Area (Subtle on mobile, spaced on desktop) */}
          {/* Floating Crayon Rainbow (Left of headline - iconic touch retained on mobile) */}
          <div className="pointer-events-none absolute left-1 sm:left-10 lg:left-24 top-1 sm:top-8 -rotate-12 select-none z-10">
            <Image
              src="/stickers/crayon-rainbow.png"
              alt=""
              width={130}
              height={100}
              className="h-7 w-auto sm:h-20 lg:h-24 object-contain drop-shadow-2xs opacity-90"
            />
          </div>

          {/* Floating Crayon Pink Flower (Right of headline - desktop only) */}
          <div className="pointer-events-none absolute right-2 sm:right-12 lg:right-28 top-2 sm:top-6 rotate-12 select-none z-10 hidden sm:block">
            <Image
              src="/stickers/crayon-pink-flower.png"
              alt=""
              width={110}
              height={110}
              className="h-10 w-auto sm:h-20 lg:h-24 object-contain drop-shadow-2xs opacity-95"
            />
          </div>

          {/* Floating Crayon Green Dinosaur (Bottom Left of hero - desktop only) */}
          <div className="pointer-events-none absolute left-2 sm:left-[14%] bottom-2 sm:bottom-6 rotate-6 select-none opacity-95 z-10 hidden sm:block">
            <Image
              src="/stickers/crayon-green-dino.png"
              alt=""
              width={100}
              height={100}
              className="h-9 w-auto sm:h-16 lg:h-20 object-contain drop-shadow-2xs"
            />
          </div>

          {/* Floating Crayon Pink Heart (Bottom Right of hero - desktop only) */}
          <div className="pointer-events-none absolute right-2 sm:right-[14%] bottom-2 sm:bottom-6 -rotate-6 select-none opacity-95 z-10 hidden sm:block">
            <Image
              src="/stickers/crayon-pink-heart.png"
              alt=""
              width={80}
              height={90}
              className="h-8 w-auto sm:h-14 lg:h-16 object-contain drop-shadow-2xs"
            />
          </div>

          <div className="relative mx-auto max-w-3xl z-10">
            {/* Main Tagline - Lilita One display font */}
            <h1 className="font-display text-3xl sm:text-6xl md:text-7xl font-normal text-dark-brown tracking-normal leading-[1.1] sm:leading-[1.08]">
              Little moments.
              <br />
              <span className="text-terracotta">Colourful memories.</span>
            </h1>

            {/* Sub-tagline */}
            <p className="mx-auto mt-3 sm:mt-4 max-w-xl text-sm sm:text-lg leading-relaxed text-cocoa font-medium px-2">
              Guided clay painting workshops at cozy local cafés. Pick a handcrafted clay piece, paint with vibrant colours, sip coffee, and take your masterpiece home today.
            </p>

            {/* Quick Highlights Pills */}
            <div className="relative mt-5 sm:mt-7 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs font-bold text-dark-brown">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4E8DC] px-3 sm:px-3.5 py-1.5 shadow-2xs">
                <Palette className="h-3.5 w-3.5 text-terracotta shrink-0" />
                All materials provided
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E1EEFA] px-3 sm:px-3.5 py-1.5 text-[#2C4D6F] shadow-2xs">
                <Coffee className="h-3.5 w-3.5 text-[#2C4D6F] shrink-0" />
                Café beverage included
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DDF0E4] px-3 sm:px-3.5 py-1.5 text-[#2D6643] shadow-2xs">
                <Heart className="h-3.5 w-3.5 text-[#2D6643] shrink-0" />
                No experience needed
              </span>
            </div>
          </div>
        </section>

        {/* ================= WORKSHOPS DIRECT SECTION ================= */}
        <section className="relative mx-auto max-w-6xl px-4 pb-14 sm:pb-20 sm:px-6">
          {/* CRAYON DRAWINGS: Distinct items scattered alongside Workshops Section (hidden on mobile to prevent clutter) */}
          {/* Left margin (upper): Cute Purple Dinosaur */}
          <div className="pointer-events-none absolute -left-2 sm:left-2 lg:-left-6 top-6 sm:top-10 rotate-6 select-none opacity-95 z-10 hidden sm:block">
            <Image
              src="/stickers/crayon-purple-dino.png"
              alt=""
              width={100}
              height={100}
              className="h-12 w-auto sm:h-18 lg:h-22 object-contain drop-shadow-2xs"
            />
          </div>

          {/* Right margin (upper): Crayon Strawberry */}
          <div className="pointer-events-none absolute -right-1 sm:right-2 lg:-right-4 top-14 sm:top-20 -rotate-12 select-none opacity-95 z-10 hidden sm:block">
            <Image
              src="/stickers/crayon-strawberry.png"
              alt=""
              width={85}
              height={105}
              className="h-12 w-auto sm:h-18 lg:h-22 object-contain drop-shadow-2xs"
            />
          </div>

          {/* Mid-Left: Crayon Blue Flower */}
          <div className="pointer-events-none absolute left-2 sm:-left-4 lg:-left-8 top-1/2 -translate-y-1/2 -rotate-12 select-none opacity-90 z-10 hidden sm:block">
            <Image
              src="/stickers/crayon-blue-flower.png"
              alt=""
              width={90}
              height={90}
              className="h-10 w-auto sm:h-16 lg:h-18 object-contain drop-shadow-2xs"
            />
          </div>

          {/* Mid-Right: Flying Crayon Bee */}
          <div className="pointer-events-none absolute right-1 sm:-right-4 lg:-right-6 top-1/2 -translate-y-1/2 rotate-12 select-none opacity-95 z-10 hidden sm:block">
            <Image
              src="/stickers/crayon-bee.png"
              alt=""
              width={75}
              height={75}
              className="h-9 w-auto sm:h-14 lg:h-16 object-contain drop-shadow-2xs"
            />
          </div>

          {/* Bottom Right: Crayon Pink Flower */}
          <div className="pointer-events-none absolute right-2 sm:right-6 lg:-right-4 bottom-12 rotate-12 select-none opacity-95 z-10 hidden sm:block">
            <Image
              src="/stickers/crayon-pink-flower.png"
              alt=""
              width={100}
              height={100}
              className="h-11 w-auto sm:h-18 lg:h-22 object-contain drop-shadow-2xs"
            />
          </div>

          {/* Bottom Left: Crayon Purple Flower */}
          <div className="pointer-events-none absolute left-2 sm:left-6 lg:-left-4 bottom-16 -rotate-12 select-none opacity-95 z-10 hidden sm:block">
            <Image
              src="/stickers/crayon-flower.png"
              alt=""
              width={90}
              height={100}
              className="h-11 w-auto sm:h-18 lg:h-20 object-contain drop-shadow-2xs"
            />
          </div>

          {/* Bottom Center: Crayon Pink Heart */}
          <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 -bottom-5 rotate-6 select-none opacity-90 z-10 hidden sm:block">
            <Image
              src="/stickers/crayon-pink-heart.png"
              alt=""
              width={70}
              height={80}
              className="h-8 w-auto sm:h-12 object-contain drop-shadow-2xs"
            />
          </div>

          <div className="relative mb-8 text-center z-10">
            <span className="font-handwritten text-2xl text-terracotta inline-flex items-center gap-2">
              Paint it today, take it home today
            </span>
            <h2 className="mt-1 font-display text-3xl font-normal text-dark-brown sm:text-4xl">
              Available Workshops
            </h2>
          </div>

          <div className="relative z-10">
            <WorkshopGallery initialWorkshops={workshops} />
          </div>
        </section>

        {/* ================= HOW IT WORKS (STEPS) ================= */}
        <HowItWorksSection />
      </main>

      <Footer />
    </div>
  );
}
