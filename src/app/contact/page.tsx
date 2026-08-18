"use client";

import { useState } from "react";
import BottomNav from "@/components/BottomNav";
import PageHeader from "@/components/PageHeader";

const contactItems = [
  { icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.19 18.9 19.5 19.5 0 0 1 5.19 12.9 19.79 19.79 0 0 1 2.12 4.23 2 2 0 0 1 2.12-2.12 12.84 12.84 0 0 1 2.81.7 2 2 0 0 1 1.25 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>), color: "text-navy", label: "Appelez-nous", value: "01 23 45 67 89", href: "tel:+33123456789" },
  { icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>), color: "text-whatsapp", label: "WhatsApp", value: "01 23 45 67 89", href: "https://wa.me/33123456789" },
  { icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>), color: "text-gold", label: "Email", value: "cmsconfort@gmail.com", href: "mailto:cmsconfort@gmail.com" },
  { icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>), color: "text-navy", label: "Zone d'intervention", value: "Paris & Île-de-France", href: null },
  { icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>), color: "text-navy", label: "Horaires d'ouverture", value: "7j/7 de 8h à 20h", href: null },
];

export default function ContactPage() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || message.trim().length < 5) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), message: message.trim() }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      <PageHeader title="Contactez-nous" showBack />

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

        {/* Desktop back button + title */}
        <div className="hidden lg:flex lg:items-center lg:gap-4 lg:mb-10">
          <a href="/accueil" className="text-navy/50 hover:text-navy transition-colors">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </a>
          <h1 className="text-2xl font-bold text-navy">Contactez-nous</h1>
        </div>

        {/* Navy info block — full width on desktop */}
        <div className="bg-navy rounded-card p-6 lg:p-10 text-white mb-8 lg:mb-10 lg:text-center">
          <h2 className="font-bold text-lg lg:text-2xl mb-2 lg:mb-3">Nous sommes à votre écoute !</h2>
          <p className="text-sm lg:text-base text-white/70 leading-relaxed lg:max-w-2xl lg:mx-auto">
            Une question, une demande ou un devis ? Contactez-nous, nous vous répondrons rapidement.
          </p>
        </div>

        {/* Desktop: two-column layout */}
        <div className="lg:grid lg:grid-cols-[1fr_1fr] lg:gap-10">
          {/* Contact list — 2 cols on desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 lg:gap-3 mb-8 lg:mb-0">
            {contactItems.map((item) => {
              const content = (
                <div className="flex items-center gap-3 lg:gap-4 p-4 lg:p-5 bg-surface-white border border-black/5 rounded-card hover:border-gold/20 transition-all active:scale-[0.98] lg:hover:shadow-md">
                  <span className={`${item.color} flex-shrink-0`}>{item.icon}</span>
                  <div className="min-w-0">
                    <p className="text-[10px] lg:text-xs font-semibold text-muted-light uppercase tracking-wider mb-0.5">{item.label}</p>
                    <p className="text-sm lg:text-base font-medium text-navy truncate">{item.value}</p>
                  </div>
                </div>
              );
              return item.href ? <a key={item.label} href={item.href} className="block">{content}</a> : <div key={item.label}>{content}</div>;
            })}
          </div>

          {/* Contact Form */}
          {status === "sent" ? (
            <div className="text-center py-10 lg:py-16 lg:flex lg:flex-col lg:justify-center">
              <div className="w-14 h-14 lg:w-16 lg:h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4A9C5D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              </div>
              <h3 className="text-lg lg:text-2xl font-bold text-navy mb-2">Message envoyé !</h3>
              <p className="text-sm lg:text-base text-muted">Merci {name}. Nous vous répondrons dans les plus brefs délais.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 lg:gap-5 bg-surface-white border border-black/5 rounded-card p-5 lg:p-8">
              <h3 className="font-bold text-navy text-lg lg:hidden">Envoyez-nous un message</h3>
              <div>
                <label htmlFor="name" className="text-xs lg:text-sm font-semibold text-navy mb-1.5 block">Nom complet</label>
                <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Votre nom" required
                  className="w-full bg-surface-gray border border-black/5 rounded-input px-4 py-3 lg:py-3.5 text-sm text-navy placeholder:text-muted-light focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/10 transition-all"/>
              </div>
              <div>
                <label htmlFor="message" className="text-xs lg:text-sm font-semibold text-navy mb-1.5 block">Votre message</label>
                <textarea id="message" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Décrivez votre besoin..." rows={4} required
                  className="w-full bg-surface-gray border border-black/5 rounded-input px-4 py-3 text-sm text-navy placeholder:text-muted-light focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/10 transition-all resize-none"/>
              </div>
              {status === "error" && (
                <p className="text-sm text-red-600 font-medium text-center" role="alert">
                  Une erreur est survenue. Veuillez réessayer.
                </p>
              )}
              <button type="submit" disabled={status === "sending"}
                className={`bg-gold text-white font-semibold py-4 px-6 rounded-btn text-sm lg:text-base transition-all shadow-md shadow-gold/20 min-h-[52px] ${
                  status === "sending" ? "opacity-50 cursor-not-allowed" : "hover:bg-gold-dark active:scale-[0.98]"
                }`}>
                {status === "sending" ? "ENVOI EN COURS…" : "ENVOYER LE MESSAGE"}
              </button>
            </form>
          )}
        </div>
      </div>

      <BottomNav />
    </>
  );
}
