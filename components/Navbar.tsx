"use client";
import { useState } from "react";
import Image from "next/image";

const links = [
  { label: "Accueil",  href: "/" },
  { label: "Services", href: "/#services" },
  { label: "A propos", href: "/#pourquoi" },
  { label: "Contact",  href: "/#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16 overflow-hidden">

        <a href="/" className="flex items-center shrink-0 h-16 py-1">
          <Image
            src="/logo.jpg"
            alt="Logo Royal Ambulance"
            width={160}
            height={60}
            className="h-14 w-auto object-contain"
            priority
          />
        </a>

        <nav className="hidden lg:flex items-center gap-7 text-sm text-brand-text">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="nav-link hover:text-brand-blue transition-colors">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          <a
            href="tel:+33388225300"
            className="inline-flex items-center gap-1.5 bg-brand-red hover:bg-brand-redDark text-white text-xs font-semibold px-4 py-2.5 rounded transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
            </svg>
            STAR AMBULANCE
          </a>
          <a
            href="tel:+33388213213"
            className="inline-flex items-center gap-1.5 bg-brand-blue hover:bg-brand-blueMid text-white text-xs font-semibold px-4 py-2.5 rounded transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
            </svg>
            MINUTE AMBULANCE
          </a>
        </div>

        <button className="lg:hidden text-brand-blue" onClick={() => setOpen(!open)} aria-label="Menu">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            {open
              ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
              : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
            }
          </svg>
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-3 text-sm">
          {links.map((l) => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)}
              className="text-brand-text hover:text-brand-blue py-1">{l.label}</a>
          ))}
          <a href="tel:+33388225300"
            className="mt-2 bg-brand-red text-white text-center px-5 py-3 rounded font-semibold">
            🚑 Star Ambulance — 03 88 225 300
          </a>
          <a href="tel:+33388213213"
            className="bg-brand-blue text-white text-center px-5 py-3 rounded font-semibold">
            🚑 Minute Ambulance — 03 88 213 213
          </a>
        </div>
      )}
    </header>
  );
}
