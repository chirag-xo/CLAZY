import React from "react";
import Link from "next/link";
import Image from "next/image";
import { BRAND_NAME } from "@/config/constants";

export function Header() {
  return (
    <header className="relative w-full bg-white overflow-hidden">
      <div className="relative mx-auto flex max-w-5xl items-center justify-center px-4 pt-6 pb-2 sm:pt-8 sm:pb-3">
        {/* Far Left: Crayon Purple Flower (hidden on mobile to prevent clutter) */}
        <div className="pointer-events-none absolute left-3 sm:left-10 md:left-20 top-2 sm:top-4 -rotate-12 select-none z-10 hidden sm:block">
          <Image
            src="/stickers/crayon-flower.png"
            alt=""
            width={80}
            height={90}
            className="h-10 w-auto sm:h-14 md:h-18 object-contain drop-shadow-xs opacity-95"
          />
        </div>

        {/* Centered Large Brand Logo with Flying Bee */}
        <div className="relative inline-block z-10">
          {/* Crayon Bee flying over logo */}
          <div className="pointer-events-none absolute -top-4 sm:-top-7 right-2 sm:right-4 rotate-12 select-none z-20">
            <Image
              src="/stickers/crayon-bee.png"
              alt=""
              width={80}
              height={80}
              className="h-10 w-auto sm:h-13 md:h-15 object-contain drop-shadow-xs"
            />
          </div>

          <Link
            href="/"
            className="group flex items-center justify-center transition-transform duration-200 hover:scale-105"
          >
            <Image
              src="/logo.png"
              alt={BRAND_NAME}
              width={570}
              height={180}
              priority
              className="h-28 sm:h-36 md:h-42 w-auto object-contain drop-shadow-xs"
            />
          </Link>
        </div>

        {/* Far Right: Crayon Strawberry (hidden on mobile to prevent clutter) */}
        <div className="pointer-events-none absolute right-3 sm:right-10 md:right-20 top-2 sm:top-4 rotate-12 select-none z-10 hidden sm:block">
          <Image
            src="/stickers/crayon-strawberry.png"
            alt=""
            width={75}
            height={95}
            className="h-10 w-auto sm:h-14 md:h-18 object-contain drop-shadow-xs opacity-95"
          />
        </div>
      </div>
    </header>
  );
}
