import { ContactContent } from "@/components/contact/contact-content"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Hubungi Kami",
  description:
    "Hubungi Kohvi Indonesia. Telepon, email, atau temukan kami di media sosial. Kami senang mendengar dari kamu.",
  openGraph: {
    title: "Hubungi Kami - Kohvi Indonesia",
    description: "Hubungi kami kapan saja.",
  },
}

export default function ContactPage() {
  return <ContactContent />
}
