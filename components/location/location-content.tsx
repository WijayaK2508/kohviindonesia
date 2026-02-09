"use client"

import { motion } from "framer-motion"
import { Clock, MapPin, UtensilsCrossed, ShoppingBag } from "lucide-react"
import { PageTransition } from "@/components/page-transition"
import { CatAnimation } from "@/components/cat-animation"

const hours = [
  { days: "Senin - Jumat", hours: "07.00 - 21.30" },
  { days: "Sabtu - Minggu", hours: "09.30 - 21.30" },
]

export function LocationContent() {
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
                Lokasi & Jam Buka
              </motion.h1>
              <motion.p
                className="mt-3 text-lg text-primary-foreground/70"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                Datang dan nikmati secangkir kebaikan bersama kami
              </motion.p>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <CatAnimation type="waiting" size="md" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map & Info */}
      <section className="py-16 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Map */}
            <motion.div
              className="rounded-2xl overflow-hidden border border-border shadow-sm"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <iframe
                src="https://www.google.com/maps/d/embed?mid=1ztPw-rzuK3elGBNtVh-fYm5UBSJfhXc&ehbc=2E312F"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Lokasi Kohvi Indonesia"
              />
            </motion.div>

            {/* Info */}
            <motion.div
              className="flex flex-col gap-6"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              {/* Opening Hours */}
              <div className="bg-card rounded-2xl p-6 border border-border shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center">
                    <Clock className="h-5 w-5 text-accent" />
                  </div>
                  <h2 className="text-xl font-bold text-foreground font-heading">Jam Operasional</h2>
                </div>
                <div className="flex flex-col gap-3">
                  {hours.map((item) => (
                    <div
                      key={item.days}
                      className="flex items-center justify-between py-2 border-b border-border last:border-0"
                    >
                      <span className="text-sm font-medium text-foreground">{item.days}</span>
                      <span className="text-sm text-accent font-semibold">{item.hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Service Badges */}
              <div className="bg-card rounded-2xl p-6 border border-border shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-accent" />
                  </div>
                  <h2 className="text-xl font-bold text-foreground font-heading">Layanan</h2>
                </div>
                <div className="flex flex-wrap gap-3">
                  <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2.5 rounded-xl text-sm font-medium">
                    <UtensilsCrossed className="h-4 w-4" />
                    Dine-in
                  </div>
                  <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2.5 rounded-xl text-sm font-medium">
                    <ShoppingBag className="h-4 w-4" />
                    Takeaway
                  </div>
                </div>
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                  Kami menyambut kamu untuk menikmati kopi di ruang nyaman kami atau dibawa pulang. Bagaimanapun, kebaikan selalu disertakan.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
