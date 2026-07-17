import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { FeaturedJets } from "@/components/sections/FeaturedJets";
import { Services } from "@/components/sections/Services";
import { CTABanner } from "@/components/sections/CTABanner";
import { FAQ } from "@/components/sections/FAQ";
import { Footer } from "@/components/sections/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";
import { VideoBackground } from "@/components/VideoBackground";

export default function Home() {
  return (
    <>
      <VideoBackground src="/hero_section.mp4" />
      <ScrollProgress />
      <Header />
      <main className="relative z-10">
        <Hero />
        <FeaturedJets />
        <Services />
        <CTABanner />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
