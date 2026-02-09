import { MenuContent } from "@/components/menu/menu-content"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Jelajahi menu Kohvi Indonesia - signature coffee, kopi premium, minuman non-kopi, Oatside series, dan makanan ringan.",
  openGraph: {
    title: "Menu - Kohvi Indonesia",
    description: "Jelajahi menu kopi, non-kopi, dan makanan ringan kami.",
  },
}

export default function MenuPage() {
  return <MenuContent />
}
