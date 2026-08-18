import type { Metadata } from "next";
import BottomNav from "@/components/BottomNav";
import Logo from "@/components/Logo";
import { IconStar, IconClean, IconClock, IconDiscretion, IconHome, IconAirbnb, IconHotel, IconIron, IconCalendar, IconEdit, IconLocation, IconPhoneSmall, IconArrowRight } from "@/components/Icons";

export const metadata: Metadata = {
  title: "CMS Confort — Ménage & Services Hôteliers à Paris",
  description:
    "Votre confort, notre priorité. Ménage à domicile, nettoyage Airbnb, entretien hôtelier, repassage. Professionnels qualifiés à Paris & Île-de-France.",
};

const values = [
  { Icon: IconStar, label: "Professionnalisme" },
  { Icon: IconClean, label: "Propreté" },
  { Icon: IconClock, label: "Réactivité" },
  { Icon: IconDiscretion, label: "Discrétion" },
];

const services = [
  { Icon: IconHome, title: "Ménage à domicile", desc: "Entretien régulier ou ponctuel de votre intérieur par des professionnels qualifiés." },
  { Icon: IconAirbnb, title: "Nettoyage Airbnb", desc: "Service rapide et impeccable entre deux locations, avec gestion des clés." },
  { Icon: IconHotel, title: "Entretien hôtelier", desc: "Prestations complètes pour hôtels et résidences : chambres, communs, lingerie." },
  { Icon: IconIron, title: "Repassage & remise en état", desc: "Repassage soigné, pliage et remise en état du linge pour un rendu impeccable." },
];

export default function AccueilPage() {
  return (
    <>
      {/* ========== HERO ========== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-surface-white to-surface">
        <div className="hidden lg:block absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/3 rounded-full blur-3xl translate-x-1/4 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-navy/2 rounded-full blur-3xl -translate-x-1/4 translate-y-1/2" />
        </div>

        <div className="app-container relative z-10 pt-10 pb-8 lg:pt-16 lg:pb-14">
          <div className="flex flex-col lg:flex-row lg:items-center lg:gap-16">
            {/* Left: Logo + Brand */}
            <div className="flex flex-col items-center text-center lg:items-start lg:text-left lg:flex-shrink-0 mb-8 lg:mb-0">
              <Logo size="lg" />
              <h1 className="text-2xl lg:text-4xl xl:text-5xl font-extrabold text-navy mt-3 tracking-tight">
                CMS CONFORT
              </h1>
              <p className="text-sm lg:text-base font-semibold text-gold uppercase tracking-widest mt-0.5">
                Ménage & Services Hôteliers
              </p>
            </div>

            {/* Right: Slogan + Description + Values */}
            <div className="lg:flex-1">
              <p className="text-lg lg:text-2xl font-semibold text-navy text-center lg:text-left mb-3">
                Votre confort, notre priorité
              </p>
              <p className="text-sm lg:text-base text-muted text-center lg:text-left leading-relaxed mb-6 max-w-xl">
                CMS Confort vous propose des services professionnels de ménage à domicile, nettoyage
                Airbnb, entretien hôtelier et bien plus. Notre priorité : sérieux, discrétion et
                professionnalisme.
              </p>

              {/* Values */}
              <div className="grid grid-cols-4 gap-2 lg:gap-6 max-w-lg lg:max-w-none">
                {values.map(({ Icon, label }) => (
                  <div key={label} className="flex flex-col items-center lg:flex-row lg:items-center text-center lg:text-left gap-2 lg:gap-3 p-2 lg:p-0">
                    <span className="text-navy/60 lg:text-gold lg:bg-gold/10 lg:p-2.5 lg:rounded-xl">
                      <Icon />
                    </span>
                    <span className="text-[10px] lg:text-sm font-medium text-navy/60 lg:text-navy leading-tight">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== CONTACT CARD + CTAs ========== */}
      <section className="app-container pb-10 lg:pb-14">
        {/* Contact Card */}
        <div className="bg-navy rounded-card p-5 lg:p-8 text-white mb-6 lg:mb-0 lg:flex lg:items-center lg:gap-8">
          <div className="flex items-center gap-2.5 mb-3 lg:mb-0">
            <IconLocation />
            <span className="text-sm lg:text-base font-medium">Paris & Île-de-France</span>
          </div>
          <div className="flex items-center gap-2.5">
            <IconPhoneSmall />
            <a href="tel:+33123456789" className="text-sm lg:text-base font-medium hover:text-gold-light transition-colors">
              01 23 45 67 89
            </a>
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-3 lg:gap-4 mt-4">
          <a href="/reservations" className="flex-1 flex items-center justify-center gap-2 bg-gold hover:bg-gold-dark active:scale-[0.98] text-white font-semibold py-4 lg:py-5 px-6 rounded-btn text-sm lg:text-base transition-all shadow-md shadow-gold/20 min-h-[52px]">
            <IconCalendar />
            RÉSERVER UN MÉNAGE
          </a>
          <a href="/contact" className="flex-1 flex items-center justify-center gap-2 bg-navy hover:bg-navy-light active:scale-[0.98] text-white font-semibold py-4 lg:py-5 px-6 rounded-btn text-sm lg:text-base transition-all shadow-md shadow-navy/20 min-h-[52px]">
            <IconEdit />
            DEMANDER UN DEVIS
          </a>
        </div>
      </section>

      {/* ========== NOS SERVICES ========== */}
      <section className="bg-surface-white border-t border-black/5">
        <div className="app-container py-10 lg:py-16">
          <div className="lg:flex lg:items-end lg:justify-between lg:mb-8 mb-5">
            <div>
              <h2 className="text-lg lg:text-2xl font-bold text-navy">NOS SERVICES</h2>
              <p className="text-xs lg:text-sm text-muted mt-1 lg:mt-2">
                Des prestations complètes pour tous vos besoins
              </p>
            </div>
            <a href="/services" className="hidden lg:inline-flex items-center gap-1.5 text-sm font-medium text-gold hover:text-gold-dark transition-colors">
              Voir tous les services
              <IconArrowRight />
            </a>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-5">
            {services.map(({ Icon, title, desc }) => (
              <div key={title} className="bg-surface border border-black/5 rounded-card p-4 lg:p-6 hover:border-gold/30 hover:shadow-lg transition-all active:scale-[0.98] lg:active:scale-[0.99] group cursor-pointer">
                <div className="mb-2.5 lg:mb-4 group-hover:scale-110 transition-transform">
                  <Icon />
                </div>
                <h3 className="text-sm lg:text-base font-semibold text-navy mb-1 lg:mb-2 leading-tight">
                  {title}
                </h3>
                <p className="text-[11px] lg:text-sm text-muted leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== FOOTER (desktop) ========== */}
      <footer className="hidden lg:block bg-navy text-white/50 py-10 border-t border-white/5">
        <div className="app-container">
          <div className="grid grid-cols-4 gap-8 mb-8">
            <div>
              <p className="font-bold text-white text-lg mb-1">CMS CONFORT</p>
              <p className="text-xs text-white/40 uppercase tracking-widest">Ménage & Services Hôteliers</p>
              <p className="text-sm mt-3 text-white/50">Votre confort, notre priorité.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm mb-3">Services</h4>
              <div className="flex flex-col gap-2 text-sm">
                <a href="/reservations" className="hover:text-gold transition-colors">Ménage à domicile</a>
                <a href="/reservations" className="hover:text-gold transition-colors">Nettoyage Airbnb</a>
                <a href="/reservations" className="hover:text-gold transition-colors">Entretien hôtelier</a>
                <a href="/reservations" className="hover:text-gold transition-colors">Repassage</a>
              </div>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm mb-3">Liens utiles</h4>
              <div className="flex flex-col gap-2 text-sm">
                <a href="/accueil" className="hover:text-gold transition-colors">Accueil</a>
                <a href="/contact" className="hover:text-gold transition-colors">Contact</a>
                <a href="/reservations" className="hover:text-gold transition-colors">Réservations</a>
                <a href="/avis" className="hover:text-gold transition-colors">Avis clients</a>
              </div>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm mb-3">Contact</h4>
              <div className="flex flex-col gap-2 text-sm">
                <span>01 23 45 67 89</span>
                <span>cmsconfort@gmail.com</span>
                <span>Paris & Île-de-France</span>
                <span>7j/7 — 8h à 20h</span>
              </div>
            </div>
          </div>
          <div className="border-t border-white/5 pt-6 text-center text-xs text-white/30">
            &copy; {new Date().getFullYear()} CMS Confort. Tous droits réservés.
          </div>
        </div>
      </footer>

      <BottomNav />
    </>
  );
}
