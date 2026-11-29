import React from "react";
import Link from "next/link";
import Image from "next/image";
import { BRAND_NAME } from "@/config/constants";

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E9DCD0] bg-white/95 backdrop-blur-md transition-all">
      <div className="mx-auto flex max-w-6xl items-center justify-center px-4 py-4 sm:py-5">
        {/* Centered Brand Logo */}
        <Link href="/" className="group flex items-center justify-center transition-transform duration-200 hover:scale-105">
          <Image
            src="/clazy-logo.png"
            alt={BRAND_NAME}
            width={240}
            height={70}
            priority
            className="h-12 sm:h-14 md:h-16 w-auto object-contain drop-shadow-xs"
          />
        </Link>
      </div>
    </header>
  );
}
