import Link from "next/link";
import { BRAND_NAME, BRAND_TAGLINE, BRAND_DESCRIPTION } from "@/config/constants";

/**
 * Homepage — Phase 0 placeholder.
 * This will be replaced with the full homepage in Phase 3.
 */
export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center">
      {/* Brand name */}
      <h1 className="mb-4 font-display text-5xl tracking-tight sm:text-6xl md:text-7xl">
        {BRAND_NAME}
      </h1>

      {/* Tagline */}
      <p className="mb-6 font-handwritten text-2xl text-terracotta sm:text-3xl">
        {BRAND_TAGLINE}
      </p>

      {/* Description */}
      <p className="mx-auto mb-10 max-w-lg text-lg leading-relaxed text-brand-text-muted">
        {BRAND_DESCRIPTION}
      </p>

      {/* Placeholder CTAs */}
      <div className="flex flex-col gap-4 sm:flex-row">
        <Link
          href="/experiences"
          className="rounded-xl bg-terracotta px-8 py-3 font-medium text-white transition-colors hover:bg-terracotta/90"
        >
          Explore Workshops
        </Link>
        <Link
          href="/private-events"
          className="rounded-xl border-2 border-terracotta px-8 py-3 font-medium text-terracotta transition-colors hover:bg-terracotta/5"
        >
          Host a Private Workshop
        </Link>
      </div>

      {/* Dev indicator */}
      {process.env.NODE_ENV === "development" && (
        <p className="mt-16 rounded-lg bg-warm-beige px-4 py-2 text-sm text-brand-text-muted">
          🏗️ Phase 0 — Project Foundation Complete
        </p>
      )}
    </main>
  );
}
