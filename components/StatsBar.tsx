const stats = [
  {
    icon: (
      <svg className="w-7 h-7 text-brand-blue" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
    ),
    title: "Du lundi au samedi",
    sub: "Disponibilité de 7h à 19h pour répondre à vos besoins de transport sanitaire.",
  },
  {
    icon: (
      <svg className="w-7 h-7 text-brand-blue" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
      </svg>
    ),
    title: "Depuis 2010",
    sub: "16 ans d'experience",
  },
  {
    icon: (
      <svg className="w-7 h-7 text-brand-blue" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/>
      </svg>
    ),
    title: "Interventions rapides",
    sub: "Équipes qualifiées",
  },
  {
    icon: (
      <svg className="w-7 h-7 text-brand-blue" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
      </svg>
    ),
    title: "Transport sécurisé",
    sub: "Matériel médicalisé",
  },
  {
    icon: (
      <svg className="w-7 h-7 text-brand-blue" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"/>
      </svg>
    ),
    title: "Tous types de trajets",
    sub: "Courts et longues distances",
  },
];

export default function StatsBar() {
  return (
    <div className="bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 divide-x divide-gray-100">
          {stats.map((s) => (
            <div key={s.title} className="flex items-center gap-4 px-6 py-6">
              <div className="shrink-0">{s.icon}</div>
              <div>
                <p className="font-heading font-bold text-brand-text text-sm">{s.title}</p>
                <p className="font-body text-brand-muted text-xs mt-0.5">{s.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
