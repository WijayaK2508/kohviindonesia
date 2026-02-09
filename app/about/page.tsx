import { AboutContent } from "@/components/about/about-content"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Cerita Kohvi Indonesia - filosofi kopi, kebaikan, dan komunitas hangat kami. #SipWithKindness",
  openGraph: {
    title: "Tentang Kohvi Indonesia",
    description: "Cerita kopi dan kebaikan kami.",
  },
}

export default function AboutPage() {
  return <AboutContent />
}
