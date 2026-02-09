import { LocationContent } from "@/components/location/location-content"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Lokasi & Jam Buka",
  description:
    "Temukan Kohvi Indonesia - lokasi, jam operasional, dan cara mengunjungi kami. Tersedia dine-in dan takeaway.",
  openGraph: {
    title: "Lokasi & Jam Buka - Kohvi Indonesia",
    description: "Temukan kami dan kunjungi kedai kopi kami yang nyaman.",
  },
}

export default function LocationPage() {
  return <LocationContent />
}
