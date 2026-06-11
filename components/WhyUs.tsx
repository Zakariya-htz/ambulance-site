const raisons = [
  {
    icon: (
      <svg className="w-6 h-6 text-brand-blue" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>
      </svg>
    ),
    titre: "Professionnalisme",
    desc: "Équipes formées et expérimentées",
  },
  {
    icon: (
      <svg className="w-6 h-6 text-brand-blue" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
    ),
    titre: "Disponibilité",
    desc: "Du lundi au samedi de 7h à 19h pour répondre à vos besoins de transport sanitaire.",
  },
  {
    icon: (
      <svg className="w-6 h-6 text-brand-blue" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
      </svg>
    ),
    titre: "Sécurité",
    desc: "Matériel médicalisé et conforme",
  },
  {
    icon: (
      <svg className="w-6 h-6 text-brand-blue" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
      </svg>
    ),
    titre: "Écoute",
    desc: "Accompagnement personnalisé",
  },
];

export default function WhyUs() {
  return (
    <section id="pourquoi" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Image side */}
          <div className="relative rounded-2xl overflow-hidden bg-brand-blue min-h-80"
            style={{
              backgroundImage: "url('/why-bg.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="absolute inset-0 bg-brand-blue/70" />
            <div className="relative z-10 p-10 flex flex-col justify-end h-full min-h-80">
              <h2 className="font-heading font-black text-white text-3xl md:text-4xl leading-tight mb-4">
                Une équipe dévouée<br />à votre service
              </h2>
              <p className="font-body text-blue-100 text-sm leading-relaxed mb-6 max-w-sm">
                Nous mettons tout en œuvre pour garantir votre sécurité et votre confort lors de chaque transport.
              </p>
              <a href="/equipe"
                className="inline-block bg-brand-red hover:bg-brand-redDark text-white font-heading font-bold text-sm px-6 py-3 rounded transition-colors w-fit">
                EN SAVOIR PLUS
              </a>
            </div>
          </div>

          {/* Reasons side */}
          <div>
            <div className="mb-8">
              <h2 className="font-heading font-black text-brand-text text-3xl md:text-4xl mb-2">
                Pourquoi nous choisir ?
              </h2>
              <div className="w-10 h-1 bg-brand-red rounded" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {raisons.map((r) => (
                <div key={r.titre} className="flex flex-col gap-3 p-6 rounded-xl bg-brand-gray hover:bg-brand-blueLight transition-colors">
                  <div className="w-11 h-11 rounded-lg bg-white flex items-center justify-center shadow-sm">
                    {r.icon}
                  </div>
                  <h3 className="font-heading font-bold text-brand-text text-lg">{r.titre}</h3>
                  <p className="font-body text-brand-muted text-sm">{r.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
