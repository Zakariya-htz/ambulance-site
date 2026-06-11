export default function Hero() {
  return (
    <section
      id="accueil"
      className="relative min-h-screen flex items-center pt-16"
      style={{
        backgroundImage: "url('/hero-bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(90deg, rgba(13,47,110,0.93) 40%, rgba(13,47,110,0.55) 70%, rgba(13,47,110,0.2) 100%)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full py-24">
        <div className="max-w-2xl">

          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white text-sm font-body px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full bg-green-400" />
            Disponible du lundi au samedi, 7h - 19h
          </div>

          <h1 className="font-heading font-black text-white leading-none mb-6"
            style={{ fontSize: "clamp(2.8rem, 6vw, 5rem)" }}>
            A VOS COTES,<br />
            <span className="text-white">A CHAQUE INSTANT</span>
          </h1>

          <p className="font-body text-blue-100 text-lg leading-relaxed mb-10 max-w-lg">
            Transport sanitaire en ambulance et VSL,<br />
            du lundi au samedi de 7h a 19h.
          </p>

          <div className="flex flex-wrap gap-3 mb-4">
            <a
              href="tel:+33388225300"
              className="inline-flex items-center gap-2 bg-brand-red hover:bg-brand-redDark text-white font-heading font-bold text-sm px-6 py-3.5 rounded transition-colors shadow-lg"
            >
              🚑 Star Ambulance — 03 88 225 300
            </a>
            <a
              href="tel:+33388213213"
              className="inline-flex items-center gap-2 bg-brand-blue hover:bg-brand-blueMid text-white font-heading font-bold text-sm px-6 py-3.5 rounded transition-colors shadow-lg"
            >
              🚑 Minute Ambulance — 03 88 213 213
            </a>
          </div>

          <a
            href="#services"
            className="inline-flex items-center gap-2 border-2 border-white text-white hover:bg-white hover:text-brand-blue font-heading font-bold text-base px-7 py-4 rounded transition-colors"
          >
            NOS SERVICES
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/>
            </svg>
          </a>

        </div>
      </div>
    </section>
  );
}
