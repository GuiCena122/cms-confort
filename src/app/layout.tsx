import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://cms-confort.vercel.app"
  ),
  title: {
    default: "CMS Confort — Ménage & Services Hôteliers",
    template: "%s — CMS Confort",
  },
  description:
    "Services professionnels de ménage à domicile, nettoyage Airbnb, entretien hôtelier. Paris & Île-de-France.",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "CMS Confort",
    title: "CMS Confort — Ménage & Services Hôteliers",
    description:
      "Votre confort, notre priorité. Ménage à domicile, nettoyage Airbnb, entretien hôtelier à Paris & Île-de-France.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A1628",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="flex flex-col min-h-screen">
        {/* Desktop top bar — hidden on mobile, visible from lg */}
        <header className="hidden lg:flex items-center h-16 bg-navy text-white px-6 lg:px-8 border-b border-white/5">
          <div className="app-container flex items-center justify-between w-full">
            <a href="/accueil" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
              <div className="w-9 h-9 rounded-full bg-gold flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 48 48" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 20 24 4l18 16" /><path d="M10 20v20h28V20" /><path d="M20 40V28h8v12" />
                  <circle cx="30" cy="18" r="4" /><path d="M22 34c0-4 4-6 8-6s8 2 8 6" />
                </svg>
              </div>
              <div>
                <span className="font-bold text-sm tracking-tight">CMS CONFORT</span>
                <span className="hidden xl:block text-[10px] text-white/50 uppercase tracking-widest">Ménage & Services Hôteliers</span>
              </div>
            </a>
            <nav className="flex items-center gap-1">
              {[
                { href: "/accueil", label: "Accueil" },
                { href: "/services", label: "Services" },
                { href: "/reservations", label: "Réservations" },
                { href: "/contact", label: "Contact" },
              ].map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="px-4 py-2 text-sm font-medium text-white/60 hover:text-white hover:bg-white/5 rounded-lg transition-all"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="/reservations"
                className="ml-3 bg-gold hover:bg-gold-dark text-white font-semibold px-5 py-2 rounded-btn text-sm transition-all"
              >
                Réserver
              </a>
            </nav>
          </div>
        </header>

        <main className="flex-1 lg:pb-0">{children}</main>
      </body>
    </html>
  );
}
