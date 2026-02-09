"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Star, ChevronLeft, ChevronRight, Users } from "lucide-react"
import { PageTransition } from "@/components/page-transition"
import { CatAnimation } from "@/components/cat-animation"

const reviews = [
  {
    name: "Aisyah R.",
    rating: 5,
    text: "Kedai kopi paling nyaman! Kohvi Signature Latte-nya benar-benar luar biasa. Barista-nya selalu menyapa dengan senyum hangat.",
    date: "2 minggu lalu",
  },
  {
    name: "Budi S.",
    rating: 5,
    text: "Tempat sempurna untuk bekerja remote. Wifi bagus, kopi enak, dan staf paling ramah. Tempat tujuan saya setiap pagi!",
    date: "1 bulan lalu",
  },
  {
    name: "Citra M.",
    rating: 4,
    text: "Suka banget sama suasananya dan konsep kebaikannya. Kopi Susu Gula Aren-nya favorit saya! Pasti akan datang lagi.",
    date: "3 minggu lalu",
  },
  {
    name: "Dimas P.",
    rating: 5,
    text: "Cold brew terbaik di kota! Kualitasnya konsisten setiap kali datang. Croissant-nya juga fresh dan lezat.",
    date: "1 minggu lalu",
  },
  {
    name: "Elsa K.",
    rating: 5,
    text: "Ruang komunitas yang sangat menyenangkan. Ikut workshop kopi mereka minggu lalu dan pengalamannya luar biasa!",
    date: "5 hari lalu",
  },
  {
    name: "Fajar W.",
    rating: 4,
    text: "Harga terjangkau untuk kopi berkualitas premium. Matcha latte-nya wajib dicoba untuk yang tidak suka kopi!",
    date: "2 bulan lalu",
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={`star-${i}`}
          className={`h-4 w-4 ${i < rating ? "fill-accent text-accent" : "text-border"}`}
        />
      ))}
    </div>
  )
}

export function ReviewsContent() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const visibleCount = 3

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length)
  }

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length)
  }

  const getVisibleReviews = () => {
    const result = []
    for (let i = 0; i < visibleCount; i++) {
      result.push(reviews[(currentIndex + i) % reviews.length])
    }
    return result
  }

  return (
    <PageTransition>
      {/* Header */}
      <section className="bg-primary py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1 text-center md:text-left">
              <motion.h1
                className="text-4xl md:text-5xl font-bold text-primary-foreground font-heading"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                Apa Kata Mereka
              </motion.h1>
              <motion.div
                className="mt-4 flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <div className="flex items-center gap-2 bg-accent/20 text-accent px-4 py-2 rounded-full text-sm font-medium">
                  <Star className="h-4 w-4 fill-accent" />
                  <span>4.7 Rating Rata-rata</span>
                </div>
                <div className="flex items-center gap-2 text-primary-foreground/60 text-sm">
                  <Users className="h-4 w-4" />
                  <span>Dilaporkan oleh 28 pelanggan</span>
                </div>
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <CatAnimation type="coffee" size="md" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Overall Rating */}
      <section className="py-12 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="bg-card rounded-2xl p-8 border border-border shadow-sm text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-6xl font-bold text-foreground font-heading">4.7</div>
            <div className="mt-2 flex justify-center">
              <StarRating rating={5} />
            </div>
            <p className="mt-2 text-muted-foreground text-sm">Berdasarkan 28 ulasan</p>

            {/* Rating bars */}
            <div className="mt-6 max-w-sm mx-auto flex flex-col gap-2">
              {[
                { stars: 5, percentage: 75 },
                { stars: 4, percentage: 18 },
                { stars: 3, percentage: 5 },
                { stars: 2, percentage: 2 },
                { stars: 1, percentage: 0 },
              ].map((bar) => (
                <div key={bar.stars} className="flex items-center gap-3 text-sm">
                  <span className="w-3 text-muted-foreground">{bar.stars}</span>
                  <Star className="h-3 w-3 text-accent fill-accent" />
                  <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-accent rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${bar.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    />
                  </div>
                  <span className="w-8 text-right text-muted-foreground">{bar.percentage}%</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Review carousel */}
      <section className="py-12 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground font-heading">Ulasan Terbaru</h2>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
                aria-label="Ulasan sebelumnya"
              >
                <ChevronLeft className="h-5 w-5 text-foreground" />
              </button>
              <button
                type="button"
                onClick={next}
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
                aria-label="Ulasan selanjutnya"
              >
                <ChevronRight className="h-5 w-5 text-foreground" />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-4"
            >
              {getVisibleReviews().map((review, index) => (
                <motion.div
                  key={`${review.name}-${index}`}
                  className="bg-card rounded-2xl p-6 border border-border shadow-sm"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <StarRating rating={review.rating} />
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    {`"${review.text}"`}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-sm font-semibold text-foreground">{review.name}</span>
                    <span className="text-xs text-muted-foreground">{review.date}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </PageTransition>
  )
}
