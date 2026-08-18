"use client";

import { useState } from "react";
import BottomNav from "@/components/BottomNav";
import PageHeader from "@/components/PageHeader";

const steps = [
  { num: 1, label: "Service" },
  { num: 2, label: "Détails" },
  { num: 3, label: "Confirmation" },
];

const services = [
  { id: "menage", icon: (<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>), label: "Ménage à domicile" },
  { id: "airbnb", icon: (<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M21.5 8.5c0 5-9.5 13-9.5 13s-9.5-8-9.5-13a9.5 9.5 0 0 1 19 0z"/><circle cx="12" cy="8.5" r="2.5"/></svg>), label: "Nettoyage Airbnb" },
  { id: "hotelier", icon: (<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M6 10V7a6 6 0 0 1 12 0v3"/><circle cx="12" cy="16" r="1" fill="currentColor"/></svg>), label: "Entretien hôtelier" },
  { id: "repassage", icon: (<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>), label: "Repassage & remise en état" },
];

export default function ReservationsPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [form, setForm] = useState({ adresse: "", date: "", heure: "", frequence: "Ponctuelle", instructions: "" });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const updateForm = (field: string, value: string) => setForm((prev) => ({ ...prev, [field]: value }));

  const canContinue = () => {
    if (currentStep === 1) return selectedService !== null;
    if (currentStep === 2) return form.adresse.trim() !== "" && form.date !== "" && form.heure !== "";
    return true;
  };

  const submitReservation = async () => {
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service: selectedService,
          adresse: form.adresse,
          date: form.date,
          heure: form.heure,
          frequence: form.frequence,
          instructions: form.instructions,
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setSubmitted(true);
    } catch {
      setSubmitError("Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleContinue = () => {
    if (currentStep < 3) setCurrentStep((s) => s + 1);
    else submitReservation();
  };

  return (
    <>
      <PageHeader title="Réserver une prestation" showBack />

      <div className="app-container py-6 lg:py-12">
        {/* Honeypot anti-spam (hidden from humans) */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          className="absolute -left-[9999px] top-0 w-px h-px opacity-0"
          aria-hidden="true"
        />

        {/* Desktop: back button + title */}
        <div className="hidden lg:flex lg:items-center lg:gap-4 lg:mb-10">
          <a href="/accueil" className="text-navy/50 hover:text-navy transition-colors">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </a>
          <h1 className="text-2xl font-bold text-navy">Réserver une prestation</h1>
        </div>

        {/* ---- Stepper ---- */}
        <div className="flex items-center justify-center gap-0 mb-8 lg:mb-12">
          {steps.map((s, i) => (
            <div key={s.num} className="flex items-center">
              <div className="flex flex-col items-center gap-1 lg:gap-2">
                <div className={`w-9 h-9 lg:w-12 lg:h-12 rounded-full flex items-center justify-center text-sm lg:text-base font-bold transition-all ${
                  currentStep > s.num ? "bg-gold text-white" : currentStep === s.num ? "bg-gold text-white shadow-md shadow-gold/30" : "bg-surface-gray text-muted-light"
                }`}>
                  {currentStep > s.num ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  ) : s.num}
                </div>
                <span className={`text-[10px] lg:text-xs font-medium ${currentStep >= s.num ? "text-navy" : "text-muted-light"}`}>{s.label}</span>
              </div>
              {i < steps.length - 1 && (
                <div className={`w-10 lg:w-20 h-0.5 mx-1 lg:mx-2 mt-[-14px] lg:mt-[-20px] transition-colors ${currentStep > s.num ? "bg-gold" : "bg-surface-gray"}`}/>
              )}
            </div>
          ))}
        </div>

        {submitted ? (
          /* Confirmation */
          <div className="text-center py-12 lg:py-20">
            <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4 lg:mb-6">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4A9C5D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <h3 className="text-xl lg:text-3xl font-bold text-navy mb-2 lg:mb-3">Réservation confirmée !</h3>
            <p className="text-sm lg:text-base text-muted mb-6 max-w-xs lg:max-w-md mx-auto">Nous avons bien reçu votre demande. Vous recevrez une confirmation par email sous 24h.</p>
            <a href="/accueil" className="inline-flex items-center gap-2 bg-gold text-white font-semibold py-3 lg:py-4 px-8 lg:px-10 rounded-btn text-sm lg:text-base transition-all hover:bg-gold-dark">Retour à l&apos;accueil</a>
          </div>
        ) : (
          /* Desktop: two-column layout for step 2 */
          <div className={`lg:max-w-3xl lg:mx-auto ${currentStep === 2 ? "lg:grid lg:grid-cols-[1fr_280px] lg:gap-10" : ""}`}>
            {/* STEP 1 */}
            {currentStep === 1 && (
              <section>
                <h2 className="text-base lg:text-xl font-bold text-navy mb-1">1. Choisissez votre service</h2>
                <p className="text-xs lg:text-sm text-muted mb-4 lg:mb-6">Sélectionnez la prestation souhaitée</p>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
                  {services.map((svc) => (
                    <button key={svc.id} onClick={() => setSelectedService(svc.id)} className={`flex flex-col items-center text-center gap-2 lg:gap-3 p-4 lg:p-6 rounded-card border-2 transition-all active:scale-[0.98] ${
                      selectedService === svc.id ? "border-gold bg-gold/5 shadow-md shadow-gold/10" : "border-black/5 bg-surface-white hover:border-gold/30"
                    }`}>
                      <span className={selectedService === svc.id ? "text-gold" : "text-navy/60"}>{svc.icon}</span>
                      <span className="text-xs lg:text-sm font-semibold text-navy leading-tight">{svc.label}</span>
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* STEP 2 */}
            {currentStep === 2 && (
              <>
                <section>
                  <h2 className="text-base lg:text-xl font-bold text-navy mb-1">2. Détails de la prestation</h2>
                  <p className="text-xs lg:text-sm text-muted mb-4 lg:mb-6">Renseignez les informations ci-dessous</p>
                  <div className="flex flex-col gap-4 lg:gap-5">
                    {[
                      { id: "adresse", label: "Adresse", type: "text", placeholder: "Votre adresse complète" },
                      { id: "date", label: "Date", type: "date", placeholder: "" },
                      { id: "heure", label: "Heure", type: "time", placeholder: "" },
                    ].map((f) => (
                      <div key={f.id}>
                        <label htmlFor={f.id} className="text-xs lg:text-sm font-semibold text-navy mb-1.5 block">{f.label}</label>
                        <div className="relative">
                          <input id={f.id} type={f.type} value={(form as any)[f.id]} onChange={(e) => updateForm(f.id, e.target.value)}
                            placeholder={f.placeholder}
                            className="w-full bg-surface-gray border border-black/5 rounded-input px-4 py-3 lg:py-3.5 text-sm text-navy placeholder:text-muted-light focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/10 transition-all"
                          />
                          {f.id === "date" && (<svg className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-light pointer-events-none" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>)}
                          {f.id === "heure" && (<svg className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-light pointer-events-none" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>)}
                        </div>
                      </div>
                    ))}
                    <div>
                      <label htmlFor="frequence" className="text-xs lg:text-sm font-semibold text-navy mb-1.5 block">Fréquence</label>
                      <select id="frequence" value={form.frequence} onChange={(e) => updateForm("frequence", e.target.value)}
                        className="w-full bg-surface-gray border border-black/5 rounded-input px-4 py-3 lg:py-3.5 text-sm text-navy focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/10 transition-all appearance-none">
                        <option>Ponctuelle</option><option>Hebdomadaire</option><option>Bi-mensuelle</option><option>Mensuelle</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="instructions" className="text-xs lg:text-sm font-semibold text-navy mb-1.5 block">Instructions (optionnel)</label>
                      <textarea id="instructions" value={form.instructions} onChange={(e) => updateForm("instructions", e.target.value)}
                        placeholder="Besoins spécifiques, précisions..." rows={3}
                        className="w-full bg-surface-gray border border-black/5 rounded-input px-4 py-3 text-sm text-navy placeholder:text-muted-light focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/10 transition-all resize-none"/>
                    </div>
                  </div>
                </section>
                {/* Desktop sidebar reassurance */}
                <aside className="hidden lg:block">
                  <div className="bg-navy rounded-card p-6 text-white sticky top-24">
                    <h4 className="font-bold text-sm mb-3">Informations</h4>
                    <ul className="space-y-3 text-sm text-white/60">
                      <li className="flex gap-2"><span className="text-gold">✓</span> Devis gratuit</li>
                      <li className="flex gap-2"><span className="text-gold">✓</span> Sans engagement</li>
                      <li className="flex gap-2"><span className="text-gold">✓</span> Réponse sous 24h</li>
                      <li className="flex gap-2"><span className="text-gold">✓</span> Paiement après service</li>
                    </ul>
                  </div>
                </aside>
              </>
            )}

            {/* STEP 3 */}
            {currentStep === 3 && (
              <section>
                <h2 className="text-base lg:text-xl font-bold text-navy mb-1">3. Confirmation</h2>
                <p className="text-xs lg:text-sm text-muted mb-4 lg:mb-6">Vérifiez les informations avant d&apos;envoyer</p>
                <div className="bg-surface-white border border-black/5 rounded-card p-5 lg:p-8 space-y-3 lg:space-y-4">
                  {[
                    ["Service", services.find((s) => s.id === selectedService)?.label],
                    ["Adresse", form.adresse],
                    ["Date", form.date],
                    ["Heure", form.heure],
                    ["Fréquence", form.frequence],
                  ].map(([label, value]) => (
                    <div key={label} className="flex justify-between text-sm lg:text-base">
                      <span className="text-muted">{label}</span>
                      <span className="font-semibold text-navy text-right max-w-[60%]">{value}</span>
                    </div>
                  ))}
                  {form.instructions && (
                    <div className="text-sm lg:text-base pt-2 border-t border-black/5">
                      <span className="text-muted block mb-1">Instructions</span>
                      <span className="text-navy">{form.instructions}</span>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* Bottom actions */}
            {submitError && (
              <p className="text-sm text-red-600 font-medium mt-4 text-center" role="alert">
                {submitError}
              </p>
            )}
            <div className={`mt-8 flex gap-3 ${currentStep === 3 ? "lg:col-span-full" : ""}`}>
              {currentStep > 1 && (
                <button onClick={() => setCurrentStep((s) => s - 1)}
                  disabled={isSubmitting}
                  className="flex-1 lg:flex-none lg:px-10 bg-surface-gray hover:bg-gray-200 text-navy font-semibold py-4 px-6 rounded-btn text-sm lg:text-base transition-all active:scale-[0.98] min-h-[52px] disabled:opacity-40">
                  Retour
                </button>
              )}
              <button onClick={handleContinue} disabled={!canContinue() || isSubmitting}
                className={`flex-1 bg-gold text-white font-semibold py-4 px-6 rounded-btn text-sm lg:text-base transition-all active:scale-[0.98] min-h-[52px] ${
                  canContinue() && !isSubmitting ? "hover:bg-gold-dark shadow-md shadow-gold/20" : "opacity-40 cursor-not-allowed"
                }`}>
                {isSubmitting
                  ? "ENVOI EN COURS…"
                  : currentStep === 3
                  ? "CONFIRMER LA RÉSERVATION"
                  : "CONTINUER"}
              </button>
            </div>
          </div>
        )}
      </div>

      <BottomNav />
    </>
  );
}
