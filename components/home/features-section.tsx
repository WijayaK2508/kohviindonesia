"use client"

import { motion } from "framer-motion"
import { Coffee, Heart, MapPin, Clock } from "lucide-react"

const features = [
  {
    icon: Coffee,
    title: "Kopi Lokal Premium",
    description:
      "Biji kopi pilihan dari petani lokal Indonesia, diolah dengan penuh cinta untuk cita rasa terbaik.",
  },
  {
    icon: Heart,
    title: "Komunitas yang Hangat",
    description:
      "Ruang di mana kehangatan bertemu kebaikan. Setiap tegukan mendukung kebaikan lokal.",
  },
  {
    icon: MapPin,
    title: "Tempat yang Nyaman",
    description:
      "Tempat duduk nyaman dengan suasana hangat, cocok untuk bekerja, belajar, atau bersantai.",
  },
  {
    icon: Clock,
    title: "Buka Setiap Hari",
    description:
      "Senin-Jumat dari 07.00, Sabtu-Minggu dari 09.30. Tersedia dine-in dan takeaway.",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground font-heading text-balance">
            Kenapa Pilih Kohvi?
          </h2>
          <p className="mt-3 text-muted-foreground text-lg max-w-2xl mx-auto">
            Lebih dari sekadar kopi - ini komunitas yang dibangun atas kebaikan
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="bg-card rounded-2xl p-6 shadow-sm border border-border hover:shadow-md transition-shadow"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
                <feature.icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-lg font-semibold text-foreground font-heading">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
