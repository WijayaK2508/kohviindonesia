"use client"

import { motion } from "framer-motion"
import { ExternalLink, Truck } from "lucide-react"
import { PageTransition } from "@/components/page-transition"
import { CatAnimation } from "@/components/cat-animation"

const deliveryPlatforms = [
  {
    name: "GoFood",
    description: "Pesan melalui aplikasi Gojek",
    color: "bg-[#00AA13]",
    textColor: "text-[#FFFFFF]",
    url: "#",
  },
  {
    name: "GrabFood",
    description: "Pesan melalui aplikasi Grab",
    color: "bg-[#00B14F]",
    textColor: "text-[#FFFFFF]",
    url: "#",
  },
  {
    name: "ShopeeFood",
    description: "Pesan melalui aplikasi Shopee",
    color: "bg-[#EE4D2D]",
    textColor: "text-[#FFFFFF]",
    url: "#",
  },
]

export function OrderContent() {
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
                Pesan Online
              </motion.h1>
              <motion.p
                className="mt-3 text-lg text-primary-foreground/70"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                Kebaikan, kami antar ke pintu kamu.
              </motion.p>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <CatAnimation type="running" size="md" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Delivery platforms */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Truck className="h-8 w-8 text-accent" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground font-heading text-balance">
              Pilih Platform Pengiriman
            </h2>
            <p className="mt-3 text-muted-foreground">
              Tersedia di semua aplikasi pesan antar makanan
            </p>
          </motion.div>

          <div className="flex flex-col gap-4">
            {deliveryPlatforms.map((platform, index) => (
              <motion.a
                key={platform.name}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${platform.color} ${platform.textColor} rounded-2xl p-6 flex items-center justify-between shadow-lg hover:shadow-xl transition-all group`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div>
                  <h3 className="text-xl font-bold font-heading">{platform.name}</h3>
                  <p className="text-sm opacity-80">{platform.description}</p>
                </div>
                <ExternalLink className="h-5 w-5 opacity-60 group-hover:opacity-100 transition-opacity" />
              </motion.a>
            ))}
          </div>

          <motion.p
            className="text-center mt-8 text-muted-foreground text-sm"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            Atau kunjungi kami langsung untuk pengalaman dine-in yang lengkap!
          </motion.p>
        </div>
      </section>
    </PageTransition>
  )
}
