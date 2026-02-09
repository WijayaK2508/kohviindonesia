"use client"

import { motion } from "framer-motion"
import { Phone, Mail, Instagram, ExternalLink, MessageCircle } from "lucide-react"
import { PageTransition } from "@/components/page-transition"
import { CatAnimation } from "@/components/cat-animation"

const contactInfo = [
  {
    icon: Phone,
    label: "Telepon",
    value: "0889-7774-5065",
    href: "tel:08897774506",
    description: "Hubungi kami saat jam operasional",
  },
  {
    icon: Mail,
    label: "Email",
    value: "hello@kohvi.id",
    href: "mailto:hello@kohvi.id",
    description: "Kami balas dalam 24 jam",
  },
]

const socialLinks = [
  {
    name: "Instagram",
    handle: "@kohvi.id",
    icon: Instagram,
    url: "https://www.instagram.com/kohvi.id?igsh=MWIyNzZyejUxdjZzMA==",
    color: "bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737]",
  },
  {
    name: "TikTok",
    handle: "@kohvi.id",
    icon: () => (
      <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.88-2.88 2.89 2.89 0 012.88-2.88c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V9.17a8.16 8.16 0 004.76 1.52v-3.4a4.85 4.85 0 01-1-.6z" />
      </svg>
    ),
    url: "https://www.tiktok.com/@kohvi.id",
    color: "bg-[#010101]",
  },
  {
    name: "WhatsApp",
    handle: "WA Kohvi",
    icon: MessageCircle,
    url: "https://wa.me/6288977745065?text=Halo%20Kohvi",
    color: "bg-[#25D366]",
  },
]

export function ContactContent() {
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
                Hubungi Kami
              </motion.h1>
              <motion.p
                className="mt-3 text-lg text-primary-foreground/70"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                Kami senang mendengar dari kamu
              </motion.p>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <CatAnimation type="phone" size="md" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 bg-background">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {/* Direct Contact */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {contactInfo.map((contact, index) => (
              <motion.a
                key={contact.label}
                href={contact.href}
                className="bg-card rounded-2xl p-6 border border-border shadow-sm hover:shadow-md transition-all group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -2 }}
              >
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
                  <contact.icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-sm font-medium text-muted-foreground">{contact.label}</h3>
                <p className="mt-1 text-lg font-semibold text-foreground font-heading group-hover:text-accent transition-colors">
                  {contact.value}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{contact.description}</p>
              </motion.a>
            ))}
          </div>

          {/* Social Media */}
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-bold text-foreground font-heading">Ikuti Kami</h2>
            <p className="mt-2 text-muted-foreground text-sm">
              Tetap terhubung di media sosial
            </p>
          </motion.div>

          <div className="flex flex-col gap-4">
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${social.color} text-[#FFFFFF] rounded-2xl p-6 flex items-center justify-between shadow-lg hover:shadow-xl transition-all group`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#FFFFFF]/20 rounded-xl flex items-center justify-center">
                    {typeof social.icon === "function" ? (
                      <social.icon />
                    ) : (
                      <social.icon className="h-6 w-6" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold font-heading">{social.name}</h3>
                    <p className="text-sm opacity-80">{social.handle}</p>
                  </div>
                </div>
                <ExternalLink className="h-5 w-5 opacity-60 group-hover:opacity-100 transition-opacity" />
              </motion.a>
            ))}
          </div>

          <motion.div
            className="mt-12 text-center bg-card rounded-2xl p-8 border border-border"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <p className="text-lg font-semibold text-foreground font-heading">
              Setiap pesan penting buat kami.
            </p>
            <p className="mt-2 text-muted-foreground text-sm">
              Entah itu masukan, pertanyaan, atau sekadar menyapa - kami siap mendengar. #SipWithKindness
            </p>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}
