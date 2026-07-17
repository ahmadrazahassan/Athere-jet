import type { Metadata } from "next";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { CTABanner } from "@/components/sections/CTABanner";
import { VideoBackground } from "@/components/VideoBackground";
import { ScrollProgress } from "@/components/ScrollProgress";
import { AboutSections } from "@/components/about/AboutSections";

export const metadata: Metadata = {
  title: "About",
  description:
    "Since 2010, AETHER JETS has paired the world's most discerning owners with the finest aircraft in the sky — with precision, discretion, and absolute care.",
  openGraph: {
    title: "About — AETHER JETS",
    description:
      "The story, the standard, and the people behind the world's premier private jet marketplace.",
  },
};

export default function AboutPage() {
  return (
    <>
      <VideoBackground src="/about_page.mp4" />
      <ScrollProgress />
      <Header />

      <main className="relative z-10">
        <AboutSections />
        <CTABanner />
      </main>

      <Footer />
    </>
  );
}
