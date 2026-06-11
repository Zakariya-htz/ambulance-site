const services = [
  {
    icon: (
      <svg className="w-10 h-10 text-brand-blue" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
        <line x1="16" y1="2" x2="16" y2="6"/>
        <line x1="8" y1="2" x2="8" y2="6"/>
        <line x1="3" y1="10" x2="21" y2="10"/>
      </svg>
    ),
    titre: "Rendez-vous",
    desc: "Transports planifiés pour vos rendez-vous médicaux.",
  },
  {
    icon: (
      <svg className="w-10 h-10 text-brand-blue" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
      </svg>
    ),
    titre: "Sortie d'urgence",
    desc: "Prise en charge depuis les services ou à domicile.",
  },
  {
    icon: (
      <svg className="w-10 h-10 text-brand-blue" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"/>
      </svg>
    ),
    titre: "Transfert",
    desc: "Transferts entre établissements ou à domicile.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-brand-gray">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="font-heading font-black text-brand-text text-4xl md:text-5xl mb-3">
            Nos services
          </h2>
          <div className="w-12 h-1 bg-brand-red rounded mx-auto" />
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {services.map((s) => (
            <div
              key={s.titre}
              className="bg-white rounded-xl p-8 flex flex-col items-center text-center shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 border border-transparent hover:border-brand-blue/10"
            >
              <div className="mb-5">{s.icon}</div>
              <h3 className="font-heading font-bold text-brand-text text-xl mb-2">{s.titre}</h3>
              <p className="font-body text-brand-muted text-sm leading-relaxed">{s.desc}</p>
              <div className="mt-6 w-8 h-0.5 bg-brand-red rounded" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
