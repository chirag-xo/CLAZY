import React from "react";
import Link from "next/link";
import Image from "next/image";
import { BRAND_NAME, BRAND_TAGLINE, INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/config/constants";
import { Phone, MapPin, Heart } from "lucide-react";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="relative border-t border-[#E9DCD0] bg-white text-dark-brown overflow-hidden">
      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16 z-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4 lg:gap-12">
          {/* Brand Info */}
          <div className="md:col-span-2">
            <div className="relative inline-block mb-5">
              {/* Flying bee over footer logo */}
              <div className="pointer-events-none absolute -top-6 sm:-top-8 -right-4 sm:-right-6 rotate-12 select-none z-10">
                <Image
                  src="/stickers/crayon-bee.png"
                  alt=""
                  width={90}
                  height={90}
                  className="h-12 sm:h-16 w-auto object-contain drop-shadow-xs"
                />
              </div>

              <Link href="/" className="inline-block transition-transform duration-200 hover:scale-105">
                <Image
                  src="/logo.png"
                  alt={BRAND_NAME}
                  width={560}
                  height={170}
                  className="h-32 sm:h-40 w-auto object-contain"
                />
              </Link>
            </div>
            <p className="font-handwritten text-2xl text-terracotta">
              {BRAND_TAGLINE}
            </p>
            <p className="mt-3 max-w-md text-sm font-medium leading-relaxed text-cocoa">
              Guided clay painting experiences at beautiful cafés across Haridwar, Dehradun, and Rishikesh. Relax, paint, sip coffee, and connect.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:gap-4 text-terracotta">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F4E8DC] px-4 py-2 text-xs font-bold text-dark-brown hover:text-terracotta hover:bg-[#E9DCD0] transition-all active:scale-95 touch-manipulation"
              >
                <InstagramIcon className="h-4 w-4 text-terracotta" />
                {INSTAGRAM_HANDLE}
              </a>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F4E8DC] px-4 py-2 text-xs font-bold text-dark-brown hover:text-terracotta hover:bg-[#E9DCD0] transition-all active:scale-95 touch-manipulation"
              >
                <Phone className="h-4 w-4 text-terracotta" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-normal text-dark-brown">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold text-cocoa">
              <li>
                <Link href="/#workshops" className="hover:text-dark-brown transition-colors">
                  Upcoming Workshops
                </Link>
              </li>
              <li>
                <Link href="/private-events" className="hover:text-dark-brown transition-colors">
                  Host Private Events
                </Link>
              </li>
            </ul>
          </div>

          {/* Cities */}
          <div>
            <h4 className="font-display text-lg font-normal text-dark-brown">
              Locations
            </h4>
            <div className="mt-4 flex flex-col gap-2.5 text-sm font-semibold text-cocoa">
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-terracotta shrink-0" />
                Haridwar, Uttarakhand
              </span>
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-terracotta shrink-0" />
                Dehradun, Uttarakhand
              </span>
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-terracotta shrink-0" />
                Rishikesh, Uttarakhand
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-[#E9DCD0] pt-6 text-xs font-semibold text-cocoa sm:flex sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Clazy Experiences. All rights reserved.</p>
          <p className="mt-2 sm:mt-0 flex items-center gap-1">
            Made with <Heart className="h-3 w-3 fill-terracotta text-terracotta" /> for creative souls.
          </p>
        </div>
      </div>
    </footer>
  );
}
