import { NutritionContent } from "@/components/nutrition/nutrition-content"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Fakta Nutrisi",
  description:
    "Informasi nutrisi menu Kohvi Indonesia - kalori, protein, karbohidrat, dan lemak. Bukan sok sehat, cuma jujur.",
  openGraph: {
    title: "Fakta Nutrisi - Kohvi Indonesia",
    description: "Informasi nutrisi lengkap untuk semua menu kami.",
  },
}

export default function NutritionPage() {
  return <NutritionContent />
}
