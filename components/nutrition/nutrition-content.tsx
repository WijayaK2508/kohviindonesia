"use client"

import { motion } from "framer-motion"
import { PageTransition } from "@/components/page-transition"
import { CatAnimation } from "@/components/cat-animation"
import Image from "next/image"

const nutritionData = [
  {
    name: "Espresso",
    reg: { calories: 5, protein: 0.3, carbs: 0.5, fat: 0.2 },
    large: { calories: 10, protein: 0.5, carbs: 1, fat: 0.3 },
  },
  {
    name: "Americano",
    reg: { calories: 10, protein: 0.5, carbs: 1, fat: 0.2 },
    large: { calories: 15, protein: 0.7, carbs: 1.5, fat: 0.3 },
  },
  {
    name: "Cappuccino",
    reg: { calories: 80, protein: 4, carbs: 6, fat: 4 },
    large: { calories: 120, protein: 6, carbs: 9, fat: 6 },
  },
  {
    name: "Caffe Latte",
    reg: { calories: 100, protein: 5, carbs: 8, fat: 4.5 },
    large: { calories: 150, protein: 7.5, carbs: 12, fat: 6.5 },
  },
  {
    name: "Kopi Susu Gula Aren",
    reg: { calories: 130, protein: 4, carbs: 18, fat: 4.5 },
    large: { calories: 195, protein: 6, carbs: 27, fat: 6.5 },
  },
  {
    name: "Cold Brew",
    reg: { calories: 5, protein: 0.3, carbs: 0.5, fat: 0 },
    large: { calories: 10, protein: 0.5, carbs: 1, fat: 0 },
  },
  {
    name: "Kohvi Signature Latte",
    reg: { calories: 140, protein: 5, carbs: 16, fat: 5 },
    large: { calories: 210, protein: 7.5, carbs: 24, fat: 7.5 },
  },
  {
    name: "Matcha Latte",
    reg: { calories: 120, protein: 4, carbs: 15, fat: 4 },
    large: { calories: 180, protein: 6, carbs: 22, fat: 6 },
  },
  {
    name: "Coklat Hangat",
    reg: { calories: 150, protein: 5, carbs: 20, fat: 5.5 },
    large: { calories: 225, protein: 7.5, carbs: 30, fat: 8 },
  },
  {
    name: "Taro Latte",
    reg: { calories: 130, protein: 3.5, carbs: 18, fat: 4.5 },
    large: { calories: 195, protein: 5, carbs: 27, fat: 6.5 },
  },
  {
    name: "Oatside Latte",
    reg: { calories: 90, protein: 2, carbs: 14, fat: 3 },
    large: { calories: 135, protein: 3, carbs: 21, fat: 4.5 },
  },
]

export function NutritionContent() {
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
                Bukan Sok Sehat, Cuma Jujur.
              </motion.h1>
              <motion.p
                className="mt-3 text-lg text-primary-foreground/70"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                Informasi nutrisi untuk setiap minuman favorit kamu
              </motion.p>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <CatAnimation type="healthy" size="md" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Nutrition Table */}
      <section className="py-16 bg-primary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="bg-primary-foreground/5 backdrop-blur rounded-2xl border border-primary-foreground/10 overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="overflow-x-auto">
              <table className="w-full text-sm" role="table">
                <thead>
                  <tr className="border-b border-primary-foreground/10">
                    <th
                      className="text-left py-4 px-4 font-semibold text-primary-foreground font-heading"
                      rowSpan={2}
                    >
                      Menu
                    </th>
                    <th
                      className="text-center py-3 px-2 font-semibold text-accent font-heading border-b border-primary-foreground/10"
                      colSpan={4}
                    >
                      Regular
                    </th>
                    <th
                      className="text-center py-3 px-2 font-semibold text-accent font-heading border-b border-primary-foreground/10"
                      colSpan={4}
                    >
                      Large
                    </th>
                  </tr>
                  <tr className="border-b border-primary-foreground/10">
                    <th className="py-3 px-2 text-center text-xs text-primary-foreground/60 font-medium">
                      Kalori
                    </th>
                    <th className="py-3 px-2 text-center text-xs text-primary-foreground/60 font-medium">
                      Protein
                    </th>
                    <th className="py-3 px-2 text-center text-xs text-primary-foreground/60 font-medium">
                      Karbo
                    </th>
                    <th className="py-3 px-2 text-center text-xs text-primary-foreground/60 font-medium">
                      Lemak
                    </th>
                    <th className="py-3 px-2 text-center text-xs text-primary-foreground/60 font-medium">
                      Kalori
                    </th>
                    <th className="py-3 px-2 text-center text-xs text-primary-foreground/60 font-medium">
                      Protein
                    </th>
                    <th className="py-3 px-2 text-center text-xs text-primary-foreground/60 font-medium">
                      Karbo
                    </th>
                    <th className="py-3 px-2 text-center text-xs text-primary-foreground/60 font-medium">
                      Lemak
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {nutritionData.map((item, index) => (
                    <motion.tr
                      key={item.name}
                      className="border-b border-primary-foreground/5 hover:bg-primary-foreground/5 transition-colors"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.03 }}
                    >
                      <td className="py-3 px-4 font-medium text-primary-foreground">
                        {item.name}
                      </td>
                      <td className="py-3 px-2 text-center text-primary-foreground/70">
                        {item.reg.calories}
                      </td>
                      <td className="py-3 px-2 text-center text-primary-foreground/70">
                        {item.reg.protein}g
                      </td>
                      <td className="py-3 px-2 text-center text-primary-foreground/70">
                        {item.reg.carbs}g
                      </td>
                      <td className="py-3 px-2 text-center text-primary-foreground/70">
                        {item.reg.fat}g
                      </td>
                      <td className="py-3 px-2 text-center text-accent font-medium">
                        {item.large.calories}
                      </td>
                      <td className="py-3 px-2 text-center text-accent font-medium">
                        {item.large.protein}g
                      </td>
                      <td className="py-3 px-2 text-center text-accent font-medium">
                        {item.large.carbs}g
                      </td>
                      <td className="py-3 px-2 text-center text-accent font-medium">
                        {item.large.fat}g
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>       
          {/* Disclaimer */}
          <motion.div
            className="mt-8 bg-primary-foreground/5 rounded-2xl p-6 border border-primary-foreground/10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <p className="text-sm text-primary-foreground/60 leading-relaxed">
              <span className="font-semibold text-primary-foreground/80">Disclaimer:</span>{" "}
              Informasi nutrisi di atas adalah perkiraan dan dapat bervariasi tergantung pada bahan, ukuran porsi, dan metode penyajian. Nilai kalori dalam kkal, protein, karbohidrat, dan lemak dalam gram. Data ini disediakan untuk referensi umum dan bukan merupakan saran medis atau diet. Konsultasikan dengan ahli gizi untuk kebutuhan diet spesifik kamu.
            </p>
          </motion.div>
          {/* Featured Nutrition Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-14 flex justify-center"
          >
            <div className="relative w-full max-w-sm aspect-[3/4] rounded-3xl overflow-hidden border border-primary-foreground/10 shadow-lg bg-primary-foreground/5">
              <Image
                src="/nutrition-facts.jpg"
                alt="Informasi nutrisi minuman Kohvi"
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
