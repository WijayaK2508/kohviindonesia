import Link from "next/link"
import { Coffee, Instagram, Phone, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <Coffee className="h-6 w-6 text-accent" />
              <span className="text-lg font-bold font-heading">Kohvi Indonesia</span>
            </div>
            <p className="text-sm text-primary-foreground/70 leading-relaxed">
              Kopi lokal, vibes hangat, komunitas yang baik. #SipWithKindness
            </p>
          </div>

          {/* Menu */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-accent">
              Menu
            </h3>
            <div className="flex flex-col gap-2">
              {[
                { href: "/menu", label: "Lihat Menu" },
                { href: "/nutrition", label: "Fakta Nutrisi" },
                { href: "/order", label: "Pesan Online" },
                { href: "/reviews", label: "Ulasan" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-accent">
              Informasi
            </h3>
            <div className="flex flex-col gap-2">
              {[
                { href: "/about", label: "Tentang Kami" },
                { href: "/location", label: "Lokasi & Jam Buka" },
                { href: "/event", label: "Paket Event" },
                { href: "/partnership", label: "Kemitraan" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-accent">
              Hubungi Kami
            </h3>
            <div className="flex flex-col gap-2 text-sm text-primary-foreground/70">
              <a
                href="tel:08897774506"
                className="flex items-center gap-2 hover:text-primary-foreground transition-colors"
              >
                <Phone className="h-4 w-4" />
                0889-7774-5065
              </a>
              <a
                href="mailto:hello@kohvi.id"
                className="flex items-center gap-2 hover:text-primary-foreground transition-colors"
              >
                <Mail className="h-4 w-4" />
                hello@kohvi.id
              </a>
              <div className="flex items-center gap-3 pt-2">
                <a
                  href="https://www.instagram.com/kohvi.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href="https://www.tiktok.com/@kohvi.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                  aria-label="TikTok"
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.88-2.88 2.89 2.89 0 012.88-2.88c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V9.17a8.16 8.16 0 004.76 1.52v-3.4a4.85 4.85 0 01-1-.6z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-primary-foreground/10 text-center">
          <p className="text-xs text-primary-foreground/50">
            {new Date().getFullYear()} Kohvi Indonesia. Semua hak dilindungi. #SipWithKindness
          </p>
        </div>
      </div>
    </footer>
  )
}
