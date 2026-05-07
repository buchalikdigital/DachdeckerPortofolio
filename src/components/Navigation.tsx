"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "Leistungen", href: "#leistungen" },
  { label: "Über uns", href: "#ueber-uns" },
  { label: "Projekte", href: "#projekte" },
  { label: "Team", href: "#team" },
  { label: "Kontakt", href: "#kontakt" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLink = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "glass-dark shadow-2xl shadow-black/50" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-20">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-3 group"
          >
            <div className="relative">
              <svg
                width="44"
                height="44"
                viewBox="0 0 44 44"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="group-hover:scale-110 transition-transform duration-300"
              >
                <path
                  d="M22 4L8 16H14V36H30V16H36L22 4Z"
                  fill="url(#roofGrad)"
                  opacity="0.9"
                />
                <path
                  d="M6 16L22 2L38 16"
                  stroke="url(#roofGrad)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M17 24C17 21.2386 19.2386 19 22 19C24.7614 19 27 21.2386 27 24V36H17V24Z"
                  fill="url(#doorGrad)"
                />
                <defs>
                  <linearGradient id="roofGrad" x1="6" y1="2" x2="38" y2="36" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#D4956A" />
                    <stop offset="1" stopColor="#B87333" />
                  </linearGradient>
                  <linearGradient id="doorGrad" x1="17" y1="19" x2="27" y2="36" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#1A1D1E" stopOpacity="0.8" />
                    <stop offset="1" stopColor="#2D3436" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 bg-copper-500/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <div>
              <span className="font-bebas text-2xl tracking-widest text-white">KRONENDACH</span>
              <p className="text-[10px] text-copper-400 tracking-[0.2em] uppercase font-inter -mt-0.5">GmbH · Frankfurt</p>
            </div>
          </button>

          {/* Desktop Links */}
          <ul className="hidden lg:flex items-center gap-8">
            {links.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => handleLink(link.href)}
                  className="text-sm text-gray-300 hover:text-white font-inter tracking-wide relative group transition-colors duration-200"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-copper-500 group-hover:w-full transition-all duration-300" />
                </button>
              </li>
            ))}
          </ul>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => handleLink("#kontakt")}
              className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-copper-500 hover:bg-copper-400 text-white text-sm font-inter font-medium tracking-wide transition-all duration-300 hover:shadow-lg hover:shadow-copper-500/30 hover:scale-105"
            >
              Jetzt anfragen
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M1 7H13M7 1L13 7L7 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden w-10 h-10 flex flex-col justify-center items-center gap-1.5 group"
              aria-label="Menü"
            >
              <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 glass-dark flex flex-col items-center justify-center"
          >
            <ul className="flex flex-col items-center gap-8">
              {links.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 30 }}
                  transition={{ delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                >
                  <button
                    onClick={() => handleLink(link.href)}
                    className="font-playfair text-4xl text-white hover:text-copper-400 transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 30 }}
                transition={{ delay: links.length * 0.07 }}
              >
                <button
                  onClick={() => handleLink("#kontakt")}
                  className="mt-4 px-8 py-3 rounded-full bg-copper-500 text-white font-inter font-medium text-lg"
                >
                  Jetzt anfragen
                </button>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
