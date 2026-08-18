import type { Metadata } from "next";
import BottomNav from "@/components/BottomNav";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Avis clients",
  description:
    "Découvrez les avis de nos clients : ménage à domicile, nettoyage Airbnb, entretien hôtelier. Note moyenne de 4.9/5. CMS Confort — Paris & Île-de-France.",
};

const reviews = [
  { name: "Sophie L.", rating: 5, text: "Équipe très professionnelle et ponctuelle. Mon appartement est impeccable après chaque passage. Je recommande !" },
  { name: "Marc D.", rating: 5, text: "Service de nettoyage Airbnb au top. Mes voyageurs sont toujours satisfaits. Gestion des clés parfaite." },
  { name: "Hôtel Beau Séjour", rating: 5, text: "Prestations hôtelières de grande qualité. Équipe discrète et efficace. Un vrai partenaire de confiance." },
  { name: "Julie M.", rating: 5, text: "Repassage impeccable, le linge est rendu parfaitement plié. Un gain de temps énorme au quotidien." },
  { name: "Thomas R.", rating: 5, text: "Nettoyage après travaux spectaculaire. Plus une trace de poussière. Travail méticuleux." },
  { name: "Claire B.", rating: 5, text: "Cela fait 6 mois que je fais appel à CMS Confort chaque semaine. Régularité et qualité constantes." },
];

export default function AvisPage() {
  return (
    <>
      <PageHeader title="Avis clients" />
      <div className="app-container py-6 lg:py-12">
        <div className="hidden lg:block mb-10">
          <h1 className="text-2xl font-bold text-navy mb-2">Avis clients</h1>
          <p className="text-muted">Ce que nos clients disent de nous. Plus de 200 clients nous font confiance.</p>
        </div>
        {/* Rating summary */}
        <div className="bg-navy rounded-card p-6 lg:p-8 text-white mb-6 lg:mb-8 text-center lg:text-left lg:flex lg:items-center lg:gap-8">
          <div className="lg:flex-shrink-0">
            <p className="text-4xl lg:text-5xl font-extrabold text-gold">4.9</p>
            <div className="flex justify-center lg:justify-start gap-0.5 mt-1">
              {[1,2,3,4,5].map((i) => (<svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="#C8963E" stroke="#C8963E" strokeWidth="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>))}
            </div>
            <p className="text-xs text-white/40 mt-1">+200 avis</p>
          </div>
          <p className="text-sm text-white/60 mt-3 lg:mt-0 lg:text-base">La satisfaction de nos clients est notre plus grande fierté. Chaque avis nous aide à améliorer nos services.</p>
        </div>
        {/* Reviews grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-5">
          {reviews.map((r) => (
            <div key={r.name} className="bg-surface-white border border-black/5 rounded-card p-5 lg:p-6">
              <div className="flex gap-0.5 mb-2">
                {[1,2,3,4,5].map((i) => (<svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#C8963E" stroke="#C8963E" strokeWidth="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>))}
              </div>
              <p className="text-sm text-navy leading-relaxed mb-3">&ldquo;{r.text}&rdquo;</p>
              <p className="text-xs font-semibold text-navy">{r.name}</p>
            </div>
          ))}
        </div>
      </div>
      <BottomNav />
    </>
  );
}
