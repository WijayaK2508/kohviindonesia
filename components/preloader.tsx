"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

export function Preloader({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<"running" | "fading">("running")

  useEffect(() => {
    const timer = setTimeout(() => {
      setPhase("fading")
    }, 2800)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {phase === "fading" ? (
        <motion.div
          key="preloader-fade"
          className="fixed inset-0 z-[10000]"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          onAnimationComplete={onComplete}
          style={{
            background: "linear-gradient(135deg, #0A1E3F 0%, #1a3a6b 50%, #FFFFFF 100%)",
          }}
        />
      ) : (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center"
          style={{
            background: "linear-gradient(135deg, #0A1E3F 0%, #1a3a6b 50%, #FFFFFF 100%)",
          }}
        >
          {/* Cat running animation */}
          <motion.div
            className="relative mb-8"
            initial={{ x: "-100vw" }}
            animate={{ x: "0vw" }}
            transition={{ duration: 2, ease: "easeOut" }}
          >
            <img
              src="/kohvi-logo.png"
              alt="kohvi loading"
              className="w-24 h-24 md:w-32 md:h-32 rounded-2xl object-cover"
            />
          </motion.div>

          {/* Coffee shop destination */}
          <motion.div
            className="flex flex-col items-center gap-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
          >
            <h1 className="text-3xl md:text-5xl font-bold text-primary-foreground font-heading tracking-tight">
              Kohvi Indonesia
            </h1>
            <motion.p
              className="text-lg md:text-xl text-blue-200 font-sans"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0.5, 1] }}
              transition={{
                delay: 1.8,
                duration: 1.5,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "reverse",
              }}
            >
              Sedang menyeduh kebaikan...
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
