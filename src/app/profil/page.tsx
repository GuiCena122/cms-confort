import type { Metadata } from "next";
import BottomNav from "@/components/BottomNav";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Espace client",
  description:
    "Connectez-vous à votre espace client CMS Confort pour gérer vos réservations et suivre vos prestations de ménage.",
};

export default function ProfilPage() {
  return (
    <>
      <PageHeader title="Profil" />
      <div className="app-container py-6 lg:py-12">
        <div className="hidden lg:block mb-10">
          <h1 className="text-2xl font-bold text-navy mb-2">Espace client</h1>
          <p className="text-muted">Gérez vos réservations, votre profil et vos préférences.</p>
        </div>
        <div className="max-w-md mx-auto lg:mx-0">
          {/* Login card */}
          <div className="bg-surface-white border border-black/5 rounded-card p-6 lg:p-8 text-center">
            <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4 lg:mb-6">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gold">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
              </svg>
            </div>
            <h2 className="text-lg lg:text-xl font-bold text-navy mb-2">Connexion</h2>
            <p className="text-sm text-muted mb-6">Connectez-vous pour accéder à votre espace client et suivre vos réservations.</p>
            <div className="flex flex-col gap-3">
              <input type="email" placeholder="Votre email" className="w-full bg-surface-gray border border-black/5 rounded-input px-4 py-3 text-sm text-navy placeholder:text-muted-light focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/10 transition-all"/>
              <input type="password" placeholder="Mot de passe" className="w-full bg-surface-gray border border-black/5 rounded-input px-4 py-3 text-sm text-navy placeholder:text-muted-light focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/10 transition-all"/>
              <button className="bg-gold hover:bg-gold-dark text-white font-semibold py-3 px-6 rounded-btn text-sm transition-all shadow-md shadow-gold/20 min-h-[48px]">
                Se connecter
              </button>
            </div>
            <p className="text-xs text-muted mt-4">
              Pas encore de compte ? <a href="/contact" className="text-gold font-medium hover:underline">Contactez-nous</a>
            </p>
          </div>
        </div>
      </div>
      <BottomNav />
    </>
  );
}
