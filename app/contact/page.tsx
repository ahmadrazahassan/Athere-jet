import type { Metadata } from "next";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { VideoBackground } from "@/components/VideoBackground";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ContactSections } from "@/components/contact/ContactSections";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Speak with an AETHER JETS advisor about acquiring, selling, or financing a private jet. A dedicated advisor replies within one business day — discreetly and without obligation.",
  openGraph: {
    title: "Contact — AETHER JETS",
    description:
      "Begin the conversation with the world's premier private jet marketplace.",
  },
};

export default function ContactPage() {
  return (
    <>
      <VideoBackground src="/contact.mp4" />
      <ScrollProgress />
      <Header />

      <main className="relative z-10">
        <ContactSections />
      </main>

      <Footer />
    </>
  );
}
