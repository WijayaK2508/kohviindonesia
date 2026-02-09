"use client"

import { motion } from "framer-motion"
import { Briefcase, Users, PartyPopper, CheckCircle, Download } from "lucide-react"
import { PageTransition } from "@/components/page-transition"
import { CatAnimation } from "@/components/cat-animation"

const eventPackages = [
  {
    icon: Briefcase,
    title: "Office Event",
    description:
      "Cocok untuk meeting, workshop, atau acara internal kantor. Kami hadirkan kopi premium langsung ke ruang kerja kamu.",
    minOrder: "Minimal 30 cup",
  },
  {
    icon: Users,
    title: "Community Gathering",
    description:
      "Untuk acara komunitas, arisan, atau gathering teman. Suasana hangat dengan kopi yang mendekatkan.",
    minOrder: "Minimal 50 cup",
  },
  {
    icon: PartyPopper,
    title: "Festival & Booth",
    description:
      "Booth kopi profesional untuk festival, bazaar, atau event besar. Setup lengkap dari Kohvi.",
    minOrder: "Minimal 100 cup",
  },
]

const serviceIncludes = [
  "Booth kopi profesional dengan branding Kohvi",
  "Staff barista terlatih dan ramah",
  "Menu kopi lengkap (hot & iced)",
  "Condiment station (gula, susu, syrup)",
  "Gelas dan perlengkapan minum",
  "Setup dan cleanup oleh tim kami",
]

export function EventContent() {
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
                Paket Event Kohvi
              </motion.h1>
              <motion.p
                className="mt-3 text-lg text-primary-foreground/70"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                Hadirkan kebaikan dalam setiap acara kamu
              </motion.p>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <CatAnimation type="event" size="md" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Event Packages */}
      <section className="py-16 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-foreground font-heading">Pilih Paket Event</h2>
            <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
              Kami menyediakan layanan kopi untuk berbagai jenis acara. Setiap paket bisa disesuaikan dengan kebutuhan kamu.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {eventPackages.map((pkg, index) => (
              <motion.div
                key={pkg.title}
                className="bg-card rounded-2xl p-8 border border-border shadow-sm hover:shadow-md transition-shadow flex flex-col"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center mb-5">
                  <pkg.icon className="h-7 w-7 text-accent" />
                </div>
                <h3 className="text-xl font-bold text-foreground font-heading">{pkg.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">
                  {pkg.description}
                </p>
                <div className="mt-4 inline-flex items-center bg-accent/10 text-accent px-3 py-1.5 rounded-lg text-xs font-semibold w-fit">
                  {pkg.minOrder}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Includes */}
      <section className="py-16 bg-card">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-foreground font-heading">Layanan Termasuk</h2>
            <p className="mt-3 text-muted-foreground">
              Semua paket event kami sudah mencakup:
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {serviceIncludes.map((service, index) => (
              <motion.div
                key={service}
                className="flex items-start gap-3 bg-background rounded-xl p-4 border border-border"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-sm text-foreground leading-relaxed">{service}</span>
              </motion.div>
            ))}
          </div>

          {/* Download CTA */}
          <motion.div
            className="mt-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <a
              href="/Kohvi-Event-Package.pdf"
              className="inline-flex items-center gap-3 bg-accent text-accent-foreground px-8 py-4 rounded-xl font-semibold hover:bg-accent/90 transition-colors shadow-lg"
            >
              <Download className="h-5 w-5" />
              Download PDF Paket Event
            </a>
            <p className="mt-4 text-sm text-muted-foreground">
              Hubungi kami untuk konsultasi dan penyesuaian paket sesuai kebutuhan acara kamu.
            </p>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}
