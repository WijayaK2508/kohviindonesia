"use client"

import { motion } from "framer-motion"
import { Heart, Coffee, Users, Leaf } from "lucide-react"
import { PageTransition } from "@/components/page-transition"
import { CatAnimation } from "@/components/cat-animation"

const values = [
  {
    icon: Coffee,
    title: "Kualitas Utama",
    description:
      "Kami mengambil biji kopi langsung dari petani lokal Indonesia, memastikan setiap cangkir membawa cerita kualitas dan perhatian.",
  },
  {
    icon: Heart,
    title: "Kebaikan Selalu",
    description:
      "Setiap interaksi adalah kesempatan untuk menyebarkan kebaikan. Dari barista kami hingga komunitas kami, kehangatan adalah bahasa kami.",
  },
  {
    icon: Users,
    title: "Berbasis Komunitas",
    description:
      "Kohvi lebih dari sekadar kedai kopi - ini adalah tempat berkumpul di mana koneksi diseduh bersama setiap cangkir.",
  },
  {
    icon: Leaf,
    title: "Berkelanjutan",
    description:
      "Kami peduli pada planet kita. Biji kopi kami bersumber secara berkelanjutan, dan kami berusaha meminimalkan jejak lingkungan.",
  },
]

export function AboutContent() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="bg-primary py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1 text-center md:text-left">
              <motion.h1
                className="text-4xl md:text-5xl font-bold text-primary-foreground font-heading text-balance"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                Cerita Kohvi Indonesia
              </motion.h1>
              <motion.p
                className="mt-4 text-lg text-primary-foreground/70 leading-relaxed max-w-xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                Lahir dari kecintaan terhadap kopi Indonesia dan keyakinan bahwa setiap cangkir bisa membuat dunia sedikit lebih baik.
              </motion.p>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <CatAnimation type="drinking" size="lg" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 bg-background">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="prose prose-lg max-w-none"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-foreground font-heading text-center">
              Tentang Kohvi Indonesia
            </h2>
            <div className="mt-6 flex flex-col gap-4 text-muted-foreground leading-relaxed">
              <p>
                KOHVI adalah kata yang berasal dari Bahasa Estonia yang memiliki arti kata Kopi dan secara tidak langsung menjadi pronunciation Coffee di Indonesia (Koh-vi).
              </p>
              <p>
                KOHVI sudah berdiri sejak tahun 2019 dan akan terus berkembang untuk memberikan kopi yang konsisten dan berkualitas untuk semua orang. Dikarenakan saat ini kopi adalah bagian dari lifestyle dan menjadi kebutuhan sehari-hari untuk setiap orang dari berbagai kalangan.
              </p>
              <p>
                KOHVI melatih barista bukan hanya dalam seni meracik kopi, tetapi juga dalam seni kebaikan. bahwa secangkir kopi yang luar biasa, disajikan dengan senyum tulus, bisa mencerahkan hari siapa pun. 
              </p>
              <p className="text-accent font-semibold text-center text-xl font-heading">
                #SipWithKindness bukan sekadar tagline - ini adalah siapa kami.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.h2
            className="text-3xl font-bold text-foreground font-heading text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Nilai-Nilai Kami
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                className="bg-background rounded-2xl p-6 shadow-sm border border-border"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
                  <value.icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-foreground font-heading">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
