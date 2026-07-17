import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter-tight",
  display: "swap",
});

const siteUrl = "https://aetherjets.example";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AETHER JETS — Beyond the Clouds.",
    template: "%s — AETHER JETS",
  },
  description:
    "The world's premier private jet marketplace. Curated business jets from the world's most prestigious manufacturers since 2010.",
  keywords: [
    "private jet",
    "private jet marketplace",
    "business jet brokerage",
    "Gulfstream",
    "Bombardier",
    "Dassault Falcon",
    "aircraft acquisition",
  ],
  authors: [{ name: "AETHER JETS" }],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "AETHER JETS",
    title: "AETHER JETS — Beyond the Clouds.",
    description:
      "The world's premier private jet marketplace. Curated business jets from the world's most prestigious manufacturers since 2010.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "AETHER JETS — private jet on the tarmac at dusk",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AETHER JETS — Beyond the Clouds.",
    description:
      "The world's premier private jet marketplace. Curated business jets since 2010.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={interTight.variable}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
