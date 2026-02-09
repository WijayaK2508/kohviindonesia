"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Star, ArrowRight } from "lucide-react"
import { CatAnimation } from "@/components/cat-animation"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-primary">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-bg.jpg"
          alt=""
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-primary/80" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          {/* Left content */}
          <div className="flex-1 text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* Rating badge */}
              <div className="inline-flex items-center gap-2 bg-accent/20 text-accent px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Star className="h-4 w-4 fill-accent" />
                <span>4.7 Rating</span>
                <span className="text-primary-foreground/60">|</span>
                <span>Harga mulai Rp 15.000</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground font-heading leading-tight text-balance">
                Ngopi Dengan Rasa, Berbagi Dengan Tulus.
              </h1>

              <p className="mt-4 text-lg md:text-xl text-primary-foreground/70 leading-relaxed max-w-xl">
                Coffee shop lokal dengan harga ramah dan kualitas jujur.
              </p>

              <p className="mt-2 text-2xl font-bold text-accent font-heading">
                #SipWithKindness
              </p>
            </motion.div>

            <motion.div
              className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Link
                href="/order"
                className="inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground px-8 py-4 rounded-xl text-base font-semibold hover:bg-accent/90 transition-colors"
              >
                Pesan Sekarang
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/menu"
                className="inline-flex items-center justify-center gap-2 border-2 border-primary-foreground/30 text-primary-foreground px-8 py-4 rounded-xl text-base font-semibold hover:bg-primary-foreground/10 transition-colors"
              >
                Lihat Menu
              </Link>
            </motion.div>
          </div>

          {/* Right - Cat */}
          <motion.div
            className="flex-shrink-0"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <CatAnimation type="coffee" size="lg" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
