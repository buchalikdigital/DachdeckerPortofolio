"use client";

import { motion } from "framer-motion";

const navLinks = [
  { label: "Leistungen", href: "#leistungen" },
  { label: "Über uns", href: "#ueber-uns" },
  { label: "Projekte", href: "#projekte" },
  { label: "Team", href: "#team" },
  { label: "Kontakt", href: "#kontakt" },
];

const services = [
  "Steildach",
  "Flachdach",
  "Kupfereindeckung",
  "Dachbegrünung",
  "Dachsanierung",
  "Dachfenster",
];

export default function Footer() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Main footer */}
        <div className="py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <svg width="36" height="36" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 4L8 16H14V36H30V16H36L22 4Z" fill="url(#fRoofGrad)" opacity="0.9" />
                <path d="M6 16L22 2L38 16" stroke="url(#fRoofGrad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M17 24C17 21.239 19.239 19 22 19C24.761 19 27 21.239 27 24V36H17V24Z" fill="#1A1D1E" opacity="0.8" />
                <defs>
                  <linearGradient id="fRoofGrad" x1="6" y1="2" x2="38" y2="36" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#D4956A" />
                    <stop offset="1" stopColor="#B87333" />
                  </linearGradient>
                </defs>
              </svg>
              <div>
                <span className="font-bebas text-xl tracking-widest text-white">KRONENDACH</span>
                <p className="text-[10px] text-copper-400 tracking-[0.2em] uppercase -mt-0.5">GmbH · Frankfurt</p>
              </div>
            </div>
            <p className="text-gray-500 text-sm font-inter leading-relaxed mb-6">
              Ihr Dachdeckermeisterbetrieb in Frankfurt am Main seit 1987. Qualität, die schützt.
            </p>
            <div className="flex gap-3">
              {["facebook", "instagram", "linkedin"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-9 h-9 rounded-full border border-white/10 hover:border-copper-500/50 flex items-center justify-center text-gray-500 hover:text-copper-400 transition-all duration-200"
                >
                  <span className="text-xs font-bebas">{social[0].toUpperCase()}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-inter font-semibold text-sm mb-5 tracking-wide">Navigation</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-gray-500 text-sm font-inter hover:text-copper-400 transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-inter font-semibold text-sm mb-5 tracking-wide">Leistungen</h4>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <span className="text-gray-500 text-sm font-inter">{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-inter font-semibold text-sm mb-5 tracking-wide">Kontakt</h4>
            <div className="space-y-3 text-sm font-inter text-gray-500">
              <p>Dachstraße 12<br />60594 Frankfurt am Main</p>
              <a href="tel:+496912345678" className="block hover:text-copper-400 transition-colors">+49 69 1234 5678</a>
              <a href="mailto:info@kronendach.de" className="block hover:text-copper-400 transition-colors">info@kronendach.de</a>
              <p className="pt-2 text-xs">
                Mo–Fr: 7:00–18:00<br />Sa: 8:00–13:00
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-xs font-inter">
            © {new Date().getFullYear()} KRONENDACH GmbH · Alle Rechte vorbehalten
          </p>
          <div className="flex gap-6">
            {["Impressum", "Datenschutz", "AGB"].map((item) => (
              <a key={item} href="#" className="text-gray-600 text-xs font-inter hover:text-gray-400 transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
