export default function Footer() {
  return (
    <footer id="contact">

      {/* CTA Banner */}
      <div className="bg-brand-blue py-6 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-brand-red flex items-center justify-center shrink-0">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
              </svg>
            </div>
            <div>
              <p className="font-heading font-black text-white text-xl">Besoin d'un transport ?</p>
              <p className="font-body text-blue-200 text-sm">Disponibles du lundi au samedi, 7h - 19h.</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href="tel:+33388225300"
              className="bg-brand-red hover:bg-brand-redDark text-white font-heading font-bold px-6 py-3 rounded transition-colors text-sm text-center">
              🚑 Star — 03 88 225 300
            </a>
            <a href="tel:+33388213213"
              className="bg-white text-brand-blue hover:bg-gray-100 font-heading font-bold px-6 py-3 rounded transition-colors text-sm text-center">
              🚑 Minute — 03 88 213 213
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="bg-brand-blue/95 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-full bg-brand-red flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white" aria-hidden="true">
                  <path d="M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2zm-7 3a1 1 0 011 1v3h3a1 1 0 010 2h-3v3a1 1 0 01-2 0v-3H8a1 1 0 010-2h3V7a1 1 0 011-1z"/>
                </svg>
              </div>
              <p className="font-heading font-bold text-xs tracking-widest">ROYAL AMBULANCE</p>
            </div>
            <p className="font-body text-blue-200 text-xs leading-relaxed">
              Votre partenaire de confiance pour tous vos transports sanitaires, dans les meilleures conditions.
            </p>
          </div>

          {/* Liens rapides */}
          <div>
            <h4 className="font-heading font-bold text-sm tracking-wider mb-4 text-white">LIENS RAPIDES</h4>
            <ul className="flex flex-col gap-2 font-body text-sm text-blue-200">
              {["Accueil", "Services", "A propos", "Contact"].map((l) => (
                <li key={l}>
                  <a href="#" className="hover:text-white transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Nos services */}
          <div>
            <h4 className="font-heading font-bold text-sm tracking-wider mb-4 text-white">NOS SERVICES</h4>
            <ul className="flex flex-col gap-2 font-body text-sm text-blue-200">
              {["Transferts", "Rendez-vous medicaux", "Retour a domicile"].map((l) => (
                <li key={l}>
                  <a href="/#services" className="hover:text-white transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-sm tracking-wider mb-4 text-white">CONTACT</h4>
            <ul className="flex flex-col gap-4 font-body text-sm text-blue-200">
              <li>
                <p className="text-xs text-blue-300 mb-1 font-semibold uppercase tracking-wide">Star Ambulance</p>
                <a href="tel:+33388225300" className="hover:text-white transition-colors flex items-center gap-2">
                  <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                  </svg>
                  03 88 225 300
                </a>
              </li>
              <li>
                <p className="text-xs text-blue-300 mb-1 font-semibold uppercase tracking-wide">Minute Ambulance</p>
                <a href="tel:+33388213213" className="hover:text-white transition-colors flex items-center gap-2">
                  <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                  </svg>
                  03 88 213 213
                </a>
              </li>
              <li className="flex items-start gap-2">
                <svg className="w-4 h-4 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                </svg>
                19 Rue des Freres Lumiere<br />67201 Eckbolsheim
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-[#091d47] py-4 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-blue-300 font-body">
          <p>© {new Date().getFullYear()} Royal Ambulance — Star Ambulance & Minute Ambulance. Tous droits reserves.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Mentions legales</a>
            <a href="#" className="hover:text-white transition-colors">Politique de confidentialite</a>
          </div>
        </div>
      </div>

    </footer>
  );
}