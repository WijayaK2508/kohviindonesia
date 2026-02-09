"use client"

import { useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { PageTransition } from "@/components/page-transition"
import { CatAnimation } from "@/components/cat-animation"
import { cn } from "@/lib/utils"

type Category = "signature" | "coffee" | "non-coffee" | "oatside" | "bites"

const categories: { id: Category; label: string }[] = [
  { id: "signature", label: "Signature Coffee" },
  { id: "coffee", label: "Coffee Beverages" },
  { id: "non-coffee", label: "Non-Coffee" },
  { id: "oatside", label: "Oatside Series" },
  { id: "bites", label: "Bites & Extras" },
]

const menuItems: Record<Category, { name: string; description: string; price: string }[]> = {
  signature: [
    { name: "Kohvi Signature Latte", description: "Racikan spesial kopi dengan rempah lokal khas Kohvi", price: "Rp 22.000" },
    { name: "Kohvi Aren Delight", description: "Perpaduan espresso, susu, dan gula aren pilihan", price: "Rp 20.000" },
    { name: "Kohvi Salted Caramel", description: "Espresso dengan salted caramel dan susu segar", price: "Rp 23.000" },
    { name: "Kohvi Vanilla Cloud", description: "Latte lembut dengan sentuhan vanilla premium", price: "Rp 22.000" },
  ],
  coffee: [
    { name: "Espresso", description: "Single shot espresso yang kaya dan bold", price: "Rp 12.000" },
    { name: "Americano", description: "Espresso dengan air panas, halus dan bersih", price: "Rp 15.000" },
    { name: "Cappuccino", description: "Espresso, susu steamed, foam lembut", price: "Rp 18.000" },
    { name: "Caffe Latte", description: "Espresso dengan susu steamed yang creamy", price: "Rp 18.000" },
    { name: "Cold Brew", description: "Kopi yang direndam 12 jam, halus dan menyegarkan", price: "Rp 20.000" },
    { name: "Kopi Susu Gula Aren", description: "Favorit lokal dengan gula aren asli", price: "Rp 16.000" },
    { name: "Affogato", description: "Espresso di atas es krim vanilla", price: "Rp 25.000" },
    { name: "V60 Pour Over", description: "Manual brew untuk penikmat kopi sejati", price: "Rp 20.000" },
  ],
  "non-coffee": [
    { name: "Matcha Latte", description: "Matcha premium Jepang dengan susu", price: "Rp 20.000" },
    { name: "Coklat Hangat", description: "Dark chocolate yang kaya dengan susu", price: "Rp 18.000" },
    { name: "Taro Latte", description: "Taro creamy dengan susu steamed", price: "Rp 18.000" },
    { name: "Lemon Tea Segar", description: "Teh menyegarkan dengan lemon segar", price: "Rp 12.000" },
    { name: "Mango Smoothie", description: "Mangga segar yang diblender halus", price: "Rp 18.000" },
    { name: "Thai Tea", description: "Thai tea klasik, dingin atau panas", price: "Rp 15.000" },
  ],
  oatside: [
    { name: "Oatside Latte", description: "Latte dengan susu oat Oatside yang creamy", price: "Rp 25.000" },
    { name: "Oatside Matcha", description: "Matcha latte dengan susu oat premium", price: "Rp 25.000" },
    { name: "Oatside Chocolate", description: "Coklat hangat dengan susu oat", price: "Rp 23.000" },
    { name: "Oatside Cold Brew", description: "Cold brew dengan sentuhan susu oat", price: "Rp 25.000" },
  ],
  bites: [
    { name: "Croissant", description: "Pastry renyah dengan mentega berkualitas", price: "Rp 15.000" },
    { name: "Banana Bread", description: "Roti pisang buatan rumahan yang lembab", price: "Rp 12.000" },
    { name: "Cookies", description: "Freshly baked chocolate chip cookies", price: "Rp 8.000" },
    { name: "Toast & Selai", description: "Roti panggang dengan selai artisan", price: "Rp 10.000" },
    { name: "French Fries", description: "Kentang goreng renyah dengan dipping sauce", price: "Rp 15.000" },
    { name: "Club Sandwich", description: "Sandwich triple-decker klasik", price: "Rp 22.000" },
  ],
}

export function MenuContent() {
  const [activeCategory, setActiveCategory] = useState<Category>("signature")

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
                Menu Kami
              </motion.h1>
              <motion.p
                className="mt-3 text-lg text-primary-foreground/70"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                Diracik dengan cinta, disajikan dengan kebaikan
              </motion.p>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <CatAnimation type="pointing" size="md" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Menu */}
      <section className="py-16 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "px-5 py-2.5 rounded-xl text-sm font-semibold transition-all",
                  activeCategory === cat.id
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "bg-card text-muted-foreground border border-border hover:bg-muted"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Menu grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {menuItems[activeCategory].map((item, index) => (
                <motion.div
                  key={item.name}
                  className="bg-card rounded-2xl p-5 border border-border shadow-sm hover:shadow-md transition-shadow"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -2 }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground font-heading">
                        {item.name}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <span className="text-accent font-bold text-sm whitespace-nowrap">
                      {item.price}
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
          {/* Featured Menu Image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 flex justify-center"
        >
          <div className="relative w-full max-w-sm aspect-[3/4] rounded-3xl overflow-hidden border border-border shadow-lg bg-card">
            <Image
              src="/menu-kohvi.jpg"
              alt="Menu unggulan Kohvi"
              fill
              className="object-cover"
              priority
            />
          </div>
        </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}
