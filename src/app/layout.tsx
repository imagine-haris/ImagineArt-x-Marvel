import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/config/site";
import "./globals.css";

const sans = localFont({
  src: "./fonts/sans.woff2",
  weight: "400 600",
  display: "swap",
  variable: "--font-sans",
});

const display = localFont({
  src: "./fonts/display.woff2",
  weight: "900",
  style: "italic",
  display: "swap",
  variable: "--font-display",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: site.title,
  description: site.description,
  openGraph: {
    title: "Win a ticket to Avengers: Doomsday",
    description: "Show us the best thing you've made on ImagineArt. The five best entries each win a free ticket.",
    images: [{ url: "/assets/poster.webp", width: 1400, height: 1910 }],
  },
};

export const viewport: Viewport = { themeColor: "#0f0f0f", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
