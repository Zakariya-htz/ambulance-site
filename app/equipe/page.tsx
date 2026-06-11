"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Equipe() {
  return (
    <main>
      <Navbar />

      {/* HERO */}
      <section
        className="relative min-h-screen flex items-center pt-16"
        style={{
          backgroundImage: "url('/equipe-hero.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center top",
        }}
      >
        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(13,47,110,0.88) 45%, rgba(13,47,110,0.3) 100%)" }} />
        <div className="relative z-10 max-w-7xl mx-auto px-8 py-28">
          <p className="font-body text-blue-300 text-sm font-semibold tracking-widest uppercase mb-4">
            Notre force, ce sont nos équipes
          </p>
          <h1 className="font-heading font-black text-white leading-tight mb-4" style={{ fontSize: "clamp(2.5rem,5vw,4.5rem)" }}>
            Un personnel<br />dévoué à votre santé
          </h1>
          <div className="w-12 h-1 bg-brand-red rounded mb-6" />
          <p className="font-body text-blue-100 text-base leading-relaxed max-w-sm">
            Professionnalisme, réactivite et bienveillance sont au coeur de notre engagement quotidien pour assurer votre securité et votre confort.
          </p>
        </div>
      </section>

      {/* STATS BAR */}
      <div className="bg-white shadow-xl mx-4 md:mx-12 -mt-16 relative z-20 rounded-2xl">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-gray-100">
          {[
            { icone: "👥", chiffre: "5",   label: "Ambulanciers",          sub: "Une équipe mobilisée ",                          rouge: true  },
            { icone: "🎓", chiffre: "4/5", label: "Diplômes d'Etat",          sub: "Tous nos ambulanciers sont diplômés et qualifiés",              rouge: false },
            { icone: "⏱",  chiffre: "15",  label: "Ans d'ancienneté moyenne", sub: "Une expérience solide au service de votre sécurité",            rouge: true  },
            { icone: "❤️", chiffre: "98%",  label: "Taux de satisfaction",     sub: "La confiance de nos patients est notre plus belle réussite",    rouge: false },
          ].map((s) => (
            <div key={s.label} className="px-6 py-8">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 ${s.rouge ? "bg-red-100" : "bg-blue-100"}`}>
                <span className="text-lg">{s.icone}</span>
              </div>
              <p className={`font-heading font-black text-3xl mb-0.5 ${s.rouge ? "text-brand-red" : "text-brand-blue"}`}>{s.chiffre}</p>
              <p className="font-heading font-bold text-brand-text text-sm mb-1">{s.label}</p>
              <p className="font-body text-brand-muted text-xs leading-relaxed">{s.sub}</p>
            </div>
          ))}
        </div>
      </div>

      {/* EQUIPE COMPETENTE */}
      <section className="py-24 bg-white px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-heading font-black text-brand-text text-4xl md:text-5xl mb-3">
              Une équipe compétente et humaine
            </h2>
            <div className="w-12 h-1 bg-brand-red rounded mx-auto mb-4" />
            <p className="font-body text-brand-muted text-base max-w-lg mx-auto">
              Chaque membre de notre équipe partage les mêmes valeurs : écoute, respect, rigueur et sens du service.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { photo: "/equipe/valeur-1.jpg", icone: "👤", titre: "Professionnalisme", desc: "Des ambulanciers formes en continu pour intervenir dans toutes les situations avec rigueur." },
              { photo: "/equipe/valeur-2.jpg", icone: "🤝", titre: "Bienveillance",      desc: "L'écoute et l'empathie sont essentielles pour accompagner chaque patient sereinement." },
              { photo: "/equipe/valeur-3.jpg", icone: "🛡",  titre: "Sécurité",          desc: "La sécurité des patients et de nos équipes est notre priorité à chaque intervention." },
              { photo: "/equipe/valeur-4.jpg", icone: "⭐", titre: "Esprit d'équipe",    desc: "La cohesion et la solidarité sont au coeur de notre efficacité sur le terrain." },
            ].map((v) => (
              <div key={v.titre} className="flex flex-col items-center text-center">
                <div className="relative w-full aspect-square rounded-xl overflow-hidden mb-4 bg-brand-blueLight">
                  <img src={v.photo} alt={v.titre} className="w-full h-full object-cover" />
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-brand-blue flex items-center justify-center shadow-lg">
                    <span className="text-xl">{v.icone}</span>
                  </div>
                </div>
                <h3 className="font-heading font-black text-brand-text text-lg mb-2">{v.titre}</h3>
                <p className="font-body text-brand-muted text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CHIFFRES CLES */}
      <section className="py-20 bg-brand-gray px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icone: "📈", titre: "Ancienneté moyenne",       chiffre: "15 ans", rouge: true,  desc: "Une stabilite qui garantit experience et confiance." },
            { icone: "🎓", titre: "Diplômes & certifications", chiffre: "4/5",    rouge: false, desc: "Diplôme d'Etat d'Ambulancier et formations aux gestes d'urgence." },
            { icone: "👥", titre: "Effectif total",            chiffre: "5",      rouge: true,  desc: "Ambulanciers, regulateurs, personnel administratif et logistique." },
            { icone: "🚑", titre: "Ambulances & véhicules",    chiffre: "2",      rouge: false, desc: "Ambulances équipées pour répondre à tous vos besoins." },
          ].map((c) => (
            <div key={c.titre} className="bg-white rounded-2xl p-7 shadow-sm">
              <p className={`font-body text-sm font-semibold mb-1 flex items-center gap-2 ${c.rouge ? "text-brand-red" : "text-brand-blue"}`}>
                <span>{c.icone}</span>{c.titre}
              </p>
              <p className={`font-heading font-black text-5xl my-2 ${c.rouge ? "text-brand-red" : "text-brand-blue"}`}>{c.chiffre}</p>
              <p className="font-body text-brand-muted text-xs leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA BANNIERE */}
      <section className="bg-brand-blue py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
              <span className="text-2xl">❤️</span>
            </div>
            <div>
              <p className="font-heading font-black text-white text-xl md:text-2xl">Des hommes engages</p>
              <p className="font-body text-blue-200 text-sm">pour une mission qui a du sens.</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
  <a href="tel:+33388225300"
    className="inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-redDark text-white font-heading font-black px-6 py-4 rounded-lg transition-colors">
    🚑 Star — 03 88 225 300
  </a>
  <a href="tel:+33388213213"
    className="inline-flex items-center justify-center gap-2 bg-white text-brand-blue hover:bg-gray-100 font-heading font-black px-6 py-4 rounded-lg transition-colors">
    🚑 Minute — 03 88 213 213
  </a>
</div>
        </div>
      </section>

      {/* BANDE VALEURS */}
      <div className="bg-white border-t border-gray-100 py-6 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full border border-brand-blue/20 flex items-center justify-center">
              <svg className="w-4 h-4 text-brand-blue" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
              </svg>
            </div>
            <div>
              <p className="font-heading font-bold text-brand-text text-sm">Notre priorité : votre confiance</p>
              <p className="font-body text-brand-muted text-xs">Chaque jour, nos équipes se mobilisent pour vous offrir un service de qualité, humain et efficace.</p>
            </div>
          </div>
          <div className="flex gap-10">
            {["Écoute", "Respect", "Réactivité", "Engagement"].map((v) => (
              <div key={v} className="flex flex-col items-center gap-1">
                <div className="w-8 h-8 rounded-full bg-brand-blueLight flex items-center justify-center">
                  <svg className="w-4 h-4 text-brand-blue" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                  </svg>
                </div>
                <p className="font-body text-brand-muted text-xs">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
