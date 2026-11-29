"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { BRAND_NAME } from "@/config/constants";
import { Menu, X, Sparkles } from "lucide-react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-warm-beige/80 bg-cream/95 backdrop-blur-md transition-all">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Brand Logo */}
        <Link href="/" className="group flex items-center gap-2 py-0.5">
          <Image
            src="/clazy-logo.png"
            alt={BRAND_NAME}
            width={140}
            height={44}
            priority
            className="h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 md:flex">
          <Link
            href="/#workshops"
            className="text-sm font-medium text-dark-brown/80 transition-colors hover:text-terracotta"
          >
            Workshops
          </Link>
          <Link
            href="/private-events"
            className="text-sm font-medium text-dark-brown/80 transition-colors hover:text-terracotta"
          >
            Private Events
          </Link>
        </nav>

        {/* Action Button */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/#workshops"
            className="inline-flex items-center gap-1.5 rounded-full bg-terracotta px-5 py-2 text-sm font-semibold text-white shadow-xs transition-all hover:bg-terracotta/90 hover:shadow"
          >
            <Sparkles className="h-4 w-4" />
            Book a Workshop
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="rounded-lg p-2 text-dark-brown hover:bg-warm-beige/50 md:hidden"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-b border-warm-beige bg-cream px-6 py-5 md:hidden">
          <div className="flex flex-col gap-4">
            <Link
              href="/#workshops"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-semibold text-dark-brown hover:text-terracotta"
            >
              Available Workshops
            </Link>
            <Link
              href="/private-events"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-semibold text-dark-brown hover:text-terracotta"
            >
              Host a Private Event
            </Link>
            <div className="pt-2">
              <Link
                href="/#workshops"
                onClick={() => setMobileMenuOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-terracotta py-2.5 text-sm font-semibold text-white shadow-xs"
              >
                <Sparkles className="h-4 w-4" />
                Book a Workshop
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
