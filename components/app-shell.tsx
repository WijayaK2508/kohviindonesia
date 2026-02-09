"use client"

import { useState } from "react"
import { Preloader } from "./preloader"
import { CustomCursor } from "./custom-cursor"
import { Navbar } from "./navbar"
import { Footer } from "./footer"
import type { ReactNode } from "react"

export function AppShell({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true)

  return (
    <>
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      {!loading && (
        <>
          <CustomCursor />
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </>
      )}
    </>
  )
}
