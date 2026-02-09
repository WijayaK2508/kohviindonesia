import { EventContent } from "@/components/event/event-content"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Paket Event",
  description:
    "Paket event Kohvi Indonesia untuk acara kantor, komunitas, festival, dan booth. Tersedia booth, staff, menu & condiment station.",
  openGraph: {
    title: "Paket Event - Kohvi Indonesia",
    description: "Paket event kopi untuk berbagai acara.",
  },
}

export default function EventPage() {
  return <EventContent />
}
