import type { Metadata, Viewport } from "next";
import { DM_Sans, DM_Serif_Display, Caveat } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-handwritten",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Clazy — Creative Workshops & Experiences",
    template: "%s | Clazy",
  },
  description:
    "Discover creative experiences, meet new people and make something beautiful with your own hands. Clay painting workshops in Haridwar, Dehradun & Rishikesh.",
  keywords: [
    "clay painting",
    "workshops",
    "creative experiences",
    "Haridwar",
    "Dehradun",
    "Rishikesh",
    "art workshop",
    "team building",
    "birthday party",
  ],
  authors: [{ name: "Clazy" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Clazy",
    title: "Clazy — Creative Workshops & Experiences",
    description:
      "Discover creative experiences, meet new people and make something beautiful with your own hands.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Clazy — Creative Workshops & Experiences",
    description:
      "Discover creative experiences, meet new people and make something beautiful with your own hands.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#FFF9F1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${dmSerif.variable} ${caveat.variable}`}
    >
      <body className="min-h-screen bg-cream font-sans text-dark-brown antialiased">
        {children}
      </body>
    </html>
  );
}
