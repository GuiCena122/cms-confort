import type { Metadata } from "next";
import BottomNav from "@/components/BottomNav";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Nos services",
  description:
    "Ménage à domicile, nettoyage Airbnb, entretien hôtelier, repassage, nettoyage après travaux et déménagement. CMS Confort — Paris & Île-de-France.",
};

const allServices = [
  { title: "Ménage à domicile", desc: "Entretien régulier ou ponctuel de votre intérieur par des professionnels qualifiés, avec produits fournis." },
  { title: "Nettoyage Airbnb", desc: "Service rapide entre deux locations : ménage complet, changement des draps, gestion des clés." },
  { title: "Entretien hôtelier", desc: "Prestations pour hôtels et résidences hôtelières : chambres, parties communes, lingerie." },
  { title: "Repassage & remise en état", desc: "Repassage soigné, pliage professionnel et remise en état du linge." },
  { title: "Nettoyage après travaux", desc: "Élimination des poussières de chantier, nettoyage des surfaces, vitres et sols." },
  { title: "Nettoyage après déménagement", desc: "Remise en état complète du logement avant état des lieux de sortie." },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="Services" />
      <div className="app-container py-6 lg:py-12">
        {/* Desktop title */}
        <div className="hidden lg:block mb-10">
          <h1 className="text-2xl font-bold text-navy mb-2">Nos services</h1>
          <p className="text-muted">Des prestations complètes pour tous vos besoins de ménage et d&apos;entretien.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-5">
          {allServices.map((s) => (
            <div key={s.title} className="bg-surface-white border border-black/5 rounded-card p-5 lg:p-6 hover:border-gold/30 hover:shadow-lg transition-all">
              <h3 className="text-sm lg:text-base font-bold text-navy mb-2">{s.title}</h3>
              <p className="text-xs lg:text-sm text-muted leading-relaxed mb-4">{s.desc}</p>
              <a href="/reservations" className="inline-flex items-center gap-1.5 text-sm font-medium text-gold hover:text-gold-dark transition-colors">
                Réserver <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </a>
            </div>
          ))}
        </div>
      </div>
      <BottomNav />
    </>
  );
}
