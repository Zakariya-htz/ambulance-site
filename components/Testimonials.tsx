const temoignages = [
  {
    nom: "Patricia Lafrene",
    texte:
      "Ben et Siriman m’ont apporté du soleil dans mon désarroi ce 1 er août.Ils ont assuré un super transport et grâce a leur sourire et leur empathie leur professionnalisme j’ai passé un super moment.Je les recommande vivement",
    etoiles: 5,
  },
  {
    nom: "Neda",
    texte:
      "Ambulanciers tres compétents et polis! Travail consciencieux, efficacité, rapidité, transfert professionnel, ambulances neuves, hygiène irréprochable et délicatesse avec la patiente!Merci Almamy, Siriman, Sem, Kazim, Bilal et Toto ! Je recommande !",
    etoiles: 5,
  },
  {
    nom: "Mathieu Romani",
    texte:
      "Équipe ponctuelle ! Même pour un trajet de 120km. Ils étaient à l'heure. Agréable et professionnel. Un VSL à recommander",
    etoiles: 5,
  },
];

function Etoiles({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5 mt-4" aria-label={`${n} étoiles sur 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className={`w-4 h-4 ${i < n ? "text-yellow-400" : "text-gray-200"}`}
          fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="temoignages" className="py-20 bg-brand-gray">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <h2 className="font-heading font-black text-brand-text text-4xl md:text-5xl mb-3">
            Ils nous font confiance
          </h2>
          <div className="w-12 h-1 bg-brand-red rounded mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {temoignages.map((t) => (
            <div key={t.nom} className="bg-white rounded-xl p-8 shadow-sm relative">
              {/* Quote mark */}
              <div className="text-brand-blue/15 font-heading font-black text-8xl leading-none absolute top-4 left-6 select-none" aria-hidden="true">
                "
              </div>
              <p className="font-body text-brand-text text-sm leading-relaxed relative z-10 pt-6">
                {t.texte}
              </p>
              <Etoiles n={t.etoiles} />
              <p className="font-heading font-bold text-brand-blue text-sm mt-3">{t.nom}</p>
            </div>
          ))}
        </div>

        {/* Dots indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {[0, 1, 2].map((i) => (
            <div key={i} className={`rounded-full transition-all ${i === 0 ? "w-6 h-2 bg-brand-blue" : "w-2 h-2 bg-gray-300"}`} />
          ))}
        </div>

      </div>
    </section>
  );
}
