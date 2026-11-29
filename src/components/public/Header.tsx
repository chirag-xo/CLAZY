"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { BRAND_NAME } from "@/config/constants";
import { Menu, X, Sparkles } from "lucide-react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E9DCD0] bg-white/95 backdrop-blur-md transition-all">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Brand Logo */}
        <Link href="/" className="group flex items-center gap-2 py-0.5">
          <Image
            src="/clazy-logo.png"
            alt={BRAND_NAME}
            width={136}
            height={42}
            priority
            className="h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="/#workshops"
            className="text-sm font-bold text-ink transition-colors hover:text-dark-brown"
          >
            Workshops
          </Link>
          <Link
            href="/private-events"
            className="text-sm font-bold text-ink transition-colors hover:text-dark-brown"
          >
            Private Events
          </Link>
        </nav>

        {/* Action Button */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/#workshops"
            className="bh-btn-shadow inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-2.5 text-sm font-extrabold text-white transition-all hover:bg-clay-hover hover:scale-[1.02] active:scale-[0.98]"
          >
            <Sparkles className="h-4 w-4" />
            Book a Workshop
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="rounded-full bg-[#F4E8DC] p-2.5 text-dark-brown hover:bg-[#E9DCD0] md:hidden"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-b border-[#E9DCD0] bg-white px-6 py-5 md:hidden">
          <div className="flex flex-col gap-4">
            <Link
              href="/#workshops"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-bold text-dark-brown hover:text-terracotta"
            >
              Available Workshops
            </Link>
            <Link
              href="/private-events"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-bold text-dark-brown hover:text-terracotta"
            >
              Host a Private Event
            </Link>
            <div className="pt-2">
              <Link
                href="/#workshops"
                onClick={() => setMobileMenuOpen(false)}
                className="bh-btn-shadow flex w-full items-center justify-center gap-2 rounded-full bg-terracotta py-3 text-sm font-extrabold text-white"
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
