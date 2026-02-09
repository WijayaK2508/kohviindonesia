"use client"

import { motion } from "framer-motion"

type CatType = "coffee" | "drinking" | "pastry" | "sleeping" | "phone" | "pointing" | "waiting" | "running" | "healthy" | "event" | "partner"

const catImages: Record<CatType, string> = {
  coffee: "/kohvi-logo.png",
  drinking: "/kohvi-logo.png",
  pastry: "/kohvi-logo.png",
  sleeping: "/kohvi-logo.png",
  phone: "/kohvi-logo.png",
  pointing: "/kohvi-logo.png",
  waiting: "/kohvi-logo.png",
  running: "/kohvi-logo.png",
  healthy: "/kohvi-logo.png",
  event: "/kohvi-logo.png",
  partner: "/kohvi-logo.png",
}

const catAlts: Record<CatType, string> = {
  coffee: "Kucing lucu dengan kopi",
  drinking: "Kucing lucu minum kopi",
  pastry: "Kucing lucu makan pastry",
  sleeping: "Kucing lucu tidur di dekat biji kopi",
  phone: "Kucing lucu memegang telepon",
  pointing: "Kucing lucu menunjuk menu",
  waiting: "Kucing lucu menunggu dengan sabar",
  running: "Kucing lucu berlari",
  healthy: "Kucing lucu dengan clipboard nutrisi",
  event: "Kucing lucu merayakan event",
  partner: "Kucing lucu berjabat tangan",
}

export function CatAnimation({
  type,
  className = "",
  size = "md",
}: {
  type: CatType
  className?: string
  size?: "sm" | "md" | "lg"
}) {
  const sizeClasses = {
    sm: "w-20 h-20",
    md: "w-32 h-32",
    lg: "w-44 h-44",
  }

  return (
    <motion.div
      className={`${className}`}
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      whileHover={{ scale: 1.1, rotate: 5 }}
    >
      <img
        src={catImages[type] || "/placeholder.svg"}
        alt={catAlts[type]}
        className={`${sizeClasses[size]} rounded-2xl object-cover shadow-lg`}
        loading="lazy"
      />
    </motion.div>
  )
}
