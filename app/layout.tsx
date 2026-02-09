import React from "react"
import type { Metadata } from "next"
import { Inter, Poppins } from "next/font/google"
import { AppShell } from "@/components/app-shell"

import "./globals.css"

const _inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const _poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  title: {
    default: "Kohvi Indonesia | Coffee Shop - #SipWithKindness",
    template: "%s | Kohvi Indonesia",
  },
  description:
    "Kohvi Indonesia - Local coffee, warm vibes, kind community. Discover our premium coffee menu, cozy atmosphere, and community-driven experience. #SipWithKindness",
  keywords: [
    "Kohvi Indonesia",
    "coffee shop murah",
    "coffee shop terdekat",
    "kopi lokal Indonesia",
    "cafe ramah",
  ],
  openGraph: {
    title: "Kohvi Indonesia | Coffee Shop - #SipWithKindness",
    description:
      "Local coffee, warm vibes, kind community. Discover our premium coffee menu and cozy atmosphere.",
    type: "website",
    locale: "id_ID",
    siteName: "Kohvi Indonesia",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "CoffeeShop",
              name: "Kohvi Indonesia",
              description: "Local coffee, warm vibes, kind community.",
              telephone: "0889-7774-5065",
              email: "hello@kohvi.id",
              priceRange: "Rp 1-25.000",
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.7",
                ratingCount: "28",
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  opens: "07:00",
                  closes: "21:30",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Saturday", "Sunday"],
                  opens: "09:30",
                  closes: "21:30",
                },
              ],
              sameAs: [
                "https://www.instagram.com/kohvi.id/",
                "https://www.tiktok.com/@kohvi.id",
              ],
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  )
}
