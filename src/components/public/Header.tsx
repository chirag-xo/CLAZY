"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BRAND_NAME } from "@/config/constants";
import { Menu, X, Sparkles } from "lucide-react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-warm-beige bg-cream/90 backdrop-blur-md transition-all">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        {/* Brand Logo */}
        <Link href="/" className="group flex items-center gap-2">
          <span className="font-display text-2xl font-bold tracking-tight text-dark-brown transition-colors group-hover:text-terracotta sm:text-3xl">
            {BRAND_NAME}
          </span>
          <span className="inline-flex h-2 w-2 rounded-full bg-terracotta" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="/experiences"
            className="text-sm font-medium text-dark-brown/80 transition-colors hover:text-terracotta"
          >
            Workshops
          </Link>
          <Link
            href="/#how-it-works"
            className="text-sm font-medium text-dark-brown/80 transition-colors hover:text-terracotta"
          >
            How It Works
          </Link>
          <Link
            href="/private-events"
            className="text-sm font-medium text-dark-brown/80 transition-colors hover:text-terracotta"
          >
            Private Events
          </Link>
          <Link
            href="/#about"
            className="text-sm font-medium text-dark-brown/80 transition-colors hover:text-terracotta"
          >
            About
          </Link>
        </nav>

        {/* Action Button */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/experiences"
            className="inline-flex items-center gap-2 rounded-full bg-terracotta px-5 py-2 text-sm font-medium text-white shadow-sm transition-all hover:bg-terracotta/90 hover:shadow"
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
        <div className="border-b border-warm-beige bg-cream px-6 py-6 md:hidden">
          <div className="flex flex-col gap-4">
            <Link
              href="/experiences"
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-medium text-dark-brown hover:text-terracotta"
            >
              Workshops & Experiences
            </Link>
            <Link
              href="/#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-medium text-dark-brown hover:text-terracotta"
            >
              How It Works
            </Link>
            <Link
              href="/private-events"
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-medium text-dark-brown hover:text-terracotta"
            >
              Host a Private Event
            </Link>
            <Link
              href="/#about"
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-medium text-dark-brown hover:text-terracotta"
            >
              About Clazy
            </Link>
            <div className="pt-2">
              <Link
                href="/experiences"
                onClick={() => setMobileMenuOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-terracotta py-3 font-medium text-white shadow-sm"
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
