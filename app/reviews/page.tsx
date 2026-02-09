import { ReviewsContent } from "@/components/reviews/reviews-content"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Ulasan",
  description:
    "Lihat apa kata komunitas tentang Kohvi Indonesia. Rating 4.7 bintang dari pecinta kopi.",
  openGraph: {
    title: "Ulasan - Kohvi Indonesia",
    description: "Rating 4.7 bintang. Lihat apa kata komunitas kami.",
  },
}

export default function ReviewsPage() {
  return <ReviewsContent />
}
