import React from "react";
import Link from "next/link";
import Image from "next/image";
import { BRAND_NAME, BRAND_TAGLINE } from "@/config/constants";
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
    <footer className="border-t border-warm-beige bg-[#FBF4EB] text-dark-brown">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4 lg:gap-12">
          {/* Brand Info */}
          <div className="md:col-span-2">
            <Link href="/" className="inline-block">
              <Image
                src="/clazy-logo.png"
                alt={BRAND_NAME}
                width={130}
                height={40}
                className="h-9 w-auto object-contain mb-3"
              />
            </Link>
            <p className="font-handwritten text-xl text-terracotta">
              {BRAND_TAGLINE}
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-brand-text-muted">
              We curate guided clay painting experiences and creative workshops at beautiful cafés across Haridwar, Dehradun, and Rishikesh. Relax, paint, sip coffee, and connect.
            </p>
            <div className="mt-6 flex items-center gap-4 text-terracotta">
              <a
                href="https://instagram.com/clazy.in"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-xs font-medium text-dark-brown/80 hover:text-terracotta"
              >
                <InstagramIcon className="h-4 w-4 text-terracotta" />
                @clazy.in
              </a>
              <span className="text-warm-beige">•</span>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-xs font-medium text-dark-brown/80 hover:text-terracotta"
              >
                <Phone className="h-4 w-4 text-terracotta" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-base font-semibold text-dark-brown">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-brand-text-muted">
              <li>
                <Link href="/experiences" className="hover:text-terracotta transition-colors">
                  Upcoming Workshops
                </Link>
              </li>
              <li>
                <Link href="/private-events" className="hover:text-terracotta transition-colors">
                  Host Private Events
                </Link>
              </li>
              <li>
                <Link href="/#how-it-works" className="hover:text-terracotta transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-terracotta transition-colors">
                  Our Story
                </Link>
              </li>
            </ul>
          </div>

          {/* Cities & Policies */}
          <div>
            <h4 className="font-display text-base font-semibold text-dark-brown">
              Locations
            </h4>
            <div className="mt-4 flex flex-col gap-2 text-sm text-brand-text-muted">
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
        <div className="mt-12 border-t border-warm-beige/80 pt-6 text-xs text-brand-text-muted sm:flex sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Clazy Experiences. All rights reserved.</p>
          <p className="mt-2 sm:mt-0 flex items-center gap-1">
            Made with <Heart className="h-3 w-3 fill-terracotta text-terracotta" /> for creative souls.
          </p>
        </div>
      </div>
    </footer>
  );
}
