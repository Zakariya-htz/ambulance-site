"use client";
import { useState } from "react";

const faqs = [
  {
    q: "Comment réserver un transport ?",
    r: "Pour réserver un transport, vous pouvez contacter directement l'une de nos Ambulances :\n\n• Star Ambulance : 03 88 225 300\n• Minute Ambulance : 03 88 213 213\n\nNos équipes sont disponibles du lundi au samedi de 7h à 19h ainsi que les jours fériés pour répondre à vos demandes et organiser vos transports sanitaires.\n\nPour les transports programmés (consultations, hospitalisations, examens médicaux, etc.), nous vous recommandons de nous contacter au moins 48 heures à l'avance afin de garantir la disponibilité d'un véhicule.\n\nEn cas d'urgence vitale, composez immédiatement le 15 (SAMU) ou le 112.",
  },
  {
    q: "Quels transports sont remboursés par la Sécurité Sociale ?",
    r: "Les transports en ambulance et VSL sont pris en charge sous conditions médicales. Une prescription médicale de transport (PMT) délivrée par votre médecin est nécessaire. Nous vous accompagnons dans toutes vos démarches.",
  },
  {
    q: "Faites-vous des transports longue distance ?",
    r: "Oui, nous effectuons des transports sur toute la France. RDV médical, transferts inter-hospitaliers,retour au domicile — contactez-nous pour un devis.",
  },
  {
    q: "Puis-je être accompagné par un proche ?",
    r: "Selon les conditions du transport et la place disponible dans le véhicule, un accompagnant peut généralement être accepté. N'hésitez pas à nous en informer lors de la réservation.",
  },
  {
    q: "Assurez-vous les transferts entre hôpitaux ou cliniques ?",
    r: "Oui, nous effectuons régulièrement des transferts entre hôpitaux, cliniques, centres de rééducation, EHPAD et autres établissements de santé.",
  },
  {
    q: "Combien de temps à l'avance faut-il réserver ?",
    r: "Pour les rendez-vous médicaux programmés, nous recommandons une réservation au moins 24 à 48 heures à l'avance afin de garantir la disponibilité d'une équipe.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-6">

        <div className="text-center mb-14">
          <h2 className="font-heading font-black text-brand-text text-4xl md:text-5xl mb-3">
            Questions fréquentes
          </h2>
          <div className="w-12 h-1 bg-brand-red rounded mx-auto" />
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <div key={i}
              className={`rounded-xl border transition-all duration-200 overflow-hidden ${open === i ? "border-brand-blue" : "border-gray-100"}`}>
              <button
                className="w-full flex items-center justify-between px-6 py-5 text-left bg-white"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span className="font-body font-semibold text-brand-text text-sm pr-4">{faq.q}</span>
                <svg
                  className={`w-5 h-5 shrink-0 text-brand-blue transition-transform duration-200 ${open === i ? "rotate-45" : ""}`}
                  fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4"/>
                </svg>
              </button>
              {open === i && (
                <div className="px-6 pb-5 bg-brand-blueLight">
                  <p className="font-body text-brand-muted text-sm leading-relaxed pt-2 whitespace-pre-line">{faq.r}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
