import type { Metadata, Viewport } from "next";
import "./globals.css";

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
  themeColor: "#FFFFFF",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Gochi+Hand&family=Lilita+One&family=Nunito:wght@400;600;700;800;900&display=swap"
        />
      </head>
      <body className="min-h-screen bg-white font-sans text-dark-brown antialiased">
        {children}
      </body>
    </html>
  );
}
