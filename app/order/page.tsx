import { OrderContent } from "@/components/order/order-content"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Pesan Online",
  description:
    "Pesan kopi Kohvi Indonesia secara online melalui GoFood, GrabFood, atau ShopeeFood. Kebaikan, kami antar ke pintu kamu.",
  openGraph: {
    title: "Pesan Online - Kohvi Indonesia",
    description: "Kebaikan, kami antar ke pintu kamu.",
  },
}

export default function OrderPage() {
  return <OrderContent />
}
