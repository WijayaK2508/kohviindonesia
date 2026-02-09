import { HeroSection } from "@/components/home/hero-section"
import { FeaturesSection } from "@/components/home/features-section"
import { CtaSection } from "@/components/home/cta-section"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Beranda | Kohvi Indonesia - #SipWithKindness",
  description:
    "Kohvi Indonesia - Kopi lokal, vibes hangat, komunitas yang baik. Ngopi dengan rasa, berbagi dengan tulus.",
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <CtaSection />
    </>
  )
}
