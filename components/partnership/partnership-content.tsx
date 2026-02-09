"use client"

import { motion } from "framer-motion"
import {
  Handshake,
  TrendingUp,
  Shield,
  BookOpen,
  CheckCircle,
  Download,
  Coffee,
} from "lucide-react"
import { PageTransition } from "@/components/page-transition"
import { CatAnimation } from "@/components/cat-animation"

const benefits = [
  {
    icon: Coffee,
    title: "Brand yang Dikenal",
    description:
      "Gunakan nama dan reputasi Kohvi Indonesia yang sudah dikenal luas di komunitas kopi lokal.",
  },
  {
    icon: BookOpen,
    title: "Pelatihan Lengkap",
    description:
      "Pelatihan menyeluruh dari operasional, barista training, hingga manajemen bisnis kopi.",
  },
  {
    icon: Shield,
    title: "Dukungan Penuh",
    description:
      "Tim support yang siap membantu kamu dari awal pembukaan hingga operasional sehari-hari.",
  },
  {
    icon: TrendingUp,
    title: "Potensi Pertumbuhan",
    description:
      "Industri kopi Indonesia terus berkembang. Bergabunglah di pasar yang terus tumbuh.",
  },
]

const requirements = [
  "Memiliki lokasi strategis minimal 30m2",
  "Komitmen terhadap kualitas dan nilai-nilai Kohvi",
  "Bersedia mengikuti standar operasional Kohvi",
  "Memiliki semangat melayani komunitas",
  "Bersedia mengikuti pelatihan lengkap",
  "Modal investasi sesuai paket kemitraan",
]

export function PartnershipContent() {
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
                Kemitraan Kohvi Indonesia
              </motion.h1>
              <motion.p
                className="mt-3 text-lg text-primary-foreground/70"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                Bergabunglah dengan keluarga Kohvi dan sebarkan kebaikan
              </motion.p>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <CatAnimation type="partner" size="md" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 bg-background">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Handshake className="h-8 w-8 text-accent" />
            </div>
            <h2 className="text-3xl font-bold text-foreground font-heading text-balance">
              Peluang Kemitraan yang Bermakna
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed max-w-xl mx-auto">
              Kohvi Indonesia membuka kesempatan kemitraan bagi kamu yang ingin memiliki kedai kopi dengan konsep unik - menggabungkan kopi berkualitas dengan nilai kebaikan. Kami percaya bahwa bisnis yang baik adalah bisnis yang membawa kebaikan.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.h2
            className="text-3xl font-bold text-foreground font-heading text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Keuntungan Bermitra
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                className="bg-background rounded-2xl p-6 border border-border shadow-sm"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
                  <benefit.icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-foreground font-heading">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-16 bg-background">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-foreground font-heading">Persyaratan Mitra</h2>
            <p className="mt-3 text-muted-foreground">
              Untuk menjadi bagian dari keluarga Kohvi, berikut persyaratan yang dibutuhkan:
            </p>
          </motion.div>

          <div className="flex flex-col gap-3">
            {requirements.map((req, index) => (
              <motion.div
                key={req}
                className="flex items-start gap-3 bg-card rounded-xl p-4 border border-border"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-sm text-foreground leading-relaxed">{req}</span>
              </motion.div>
            ))}
          </div>

          {/* Investment Overview */}
          <motion.div
            className="mt-10 bg-primary rounded-2xl p-8 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-xl font-bold text-primary-foreground font-heading">
              Investasi Kemitraan
            </h3>
            <p className="mt-3 text-primary-foreground/70 text-sm leading-relaxed max-w-md mx-auto">
              Detail investasi, termasuk biaya kemitraan, estimasi modal kerja, dan proyeksi return, tersedia dalam dokumen kemitraan lengkap kami. Download PDF untuk informasi detail.
            </p>
          </motion.div>

          {/* Download CTA */}
          <motion.div
            className="mt-10 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <a
              href="/Proposal-Kemitraan-Kohvi.pdf"
              className="inline-flex items-center gap-3 bg-accent text-accent-foreground px-8 py-4 rounded-xl font-semibold hover:bg-accent/90 transition-colors shadow-lg"
            >
              <Download className="h-5 w-5" />
              Download PDF Kemitraan
            </a>
            <p className="mt-4 text-sm text-muted-foreground">
              Untuk informasi lebih lanjut, hubungi kami di hello@kohvi.id
            </p>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}
