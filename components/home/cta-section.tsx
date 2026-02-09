"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { CatAnimation } from "@/components/cat-animation"

export function CtaSection() {
  return (
    <section className="py-20 bg-primary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">
          <CatAnimation type="drinking" size="lg" className="flex-shrink-0" />

          <motion.div
            className="text-center md:text-left"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground font-heading text-balance">
              Siap Menikmati Secangkir Kebaikan?
            </h2>
            <p className="mt-3 text-lg text-primary-foreground/70 leading-relaxed max-w-xl">
              Jelajahi menu kami dan pesan kopi favoritmu hari ini. Tersedia untuk dine-in, takeaway, dan delivery.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link
                href="/menu"
                className="inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground px-8 py-3 rounded-xl font-semibold hover:bg-accent/90 transition-colors"
              >
                Lihat Menu
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/order"
                className="inline-flex items-center justify-center gap-2 border-2 border-primary-foreground/30 text-primary-foreground px-8 py-3 rounded-xl font-semibold hover:bg-primary-foreground/10 transition-colors"
              >
                Pesan Sekarang
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
