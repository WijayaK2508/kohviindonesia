import { PartnershipContent } from "@/components/partnership/partnership-content"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Kemitraan",
  description:
    "Kemitraan Kohvi Indonesia - peluang franchise kedai kopi dengan konsep kebaikan. Bergabung dan jadilah bagian dari komunitas Kohvi.",
  openGraph: {
    title: "Kemitraan - Kohvi Indonesia",
    description: "Peluang franchise kedai kopi Kohvi Indonesia.",
  },
}

export default function PartnershipPage() {
  return <PartnershipContent />
}
