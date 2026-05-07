"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const reviews = [
  {
    name: "Dr. Thomas Kessler",
    role: "Immobilieneigentümer, Frankfurt-Sachsenhausen",
    rating: 5,
    text: "KRONENDACH hat mein 150 Jahre altes Stadthaus in Sachsenhausen komplett neu eingedeckt – in Schiefer, absolut authentisch. Die Zusammenarbeit war professionell, die Ausführung perfekt. Kein einziger Kompromiss beim Material.",
    project: "Steildach-Neueindeckung",
    year: "2024",
  },
  {
    name: "Sabine Müller-Hoffmann",
    role: "Hausverwaltung Westend GmbH",
    rating: 5,
    text: "Wir betreuen über 40 Objekte in Frankfurt und KRONENDACH ist unser einziger Dachdeckerpartner. Zuverlässig, transparent in der Abrechnung und immer erreichbar. Das ist leider nicht selbstverständlich.",
    project: "Wartungsvertrag Gewerbeimmobilien",
    year: "2024",
  },
  {
    name: "Klaus und Inge Bergmann",
    role: "Privateigentümer, Kronberg im Taunus",
    rating: 5,
    text: "Nach einem Sturmschaden kam Herr Fischer innerhalb von 3 Stunden, deckte provisorisch ab und coordinated alles mit unserer Versicherung. Das Dach ist jetzt besser als vorher – wir sind begeistert.",
    project: "Sturmschaden-Sanierung & Neueindeckung",
    year: "2023",
  },
  {
    name: "Architekturbüro Strauss & Partner",
    role: "Frankfurt am Main",
    rating: 5,
    text: "Die Kupfereindeckung auf dem Penthouse am Museumsufer ist ein Kunstwerk. KRONENDACH hat unsere anspruchsvollen Planungsvorgaben exakt umgesetzt. Absolut empfehlenswert für höchste Anforderungen.",
    project: "Kupfereindeckung Luxus-Penthouse",
    year: "2023",
  },
  {
    name: "Maria Santos",
    role: "Betreiberin Kita Bockenheim",
    rating: 5,
    text: "Die Dachbegrünung auf unserem Kitahaus ist wunderschön und die Kinder lieben es. Das Team war rücksichtsvoll, hat außerhalb der Betreuungszeiten gearbeitet und alles blitzsauber hinterlassen.",
    project: "Intensive Dachbegrünung mit Spielbereich",
    year: "2022",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 16 16" fill="#B87333">
          <path d="M8 1L9.854 5.764L15 6.18L11.25 9.44L12.472 14.528L8 11.82L3.528 14.528L4.75 9.44L1 6.18L6.146 5.764L8 1Z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((c) => (c + 1) % reviews.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((c) => (c - 1 + reviews.length) % reviews.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const review = reviews[current];

  return (
    <section className="py-28 relative overflow-hidden bg-slate-900">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(184,115,51,0.07)_0%,transparent_70%)]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-copper-500/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-copper-500/30 to-transparent" />

      {/* Floating quote marks */}
      <div className="absolute top-12 left-8 lg:left-20 font-playfair text-[180px] text-copper-500/5 leading-none select-none pointer-events-none">
        &ldquo;
      </div>

      <div ref={ref} className="relative max-w-5xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-block text-copper-500 text-xs font-inter tracking-[0.3em] uppercase mb-4"
          >
            Kundenstimmen
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-playfair text-4xl sm:text-5xl text-white"
          >
            Was unsere Kunden{" "}
            <span className="text-copper-gradient">sagen</span>
          </motion.h2>
        </div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="relative"
        >
          <div className="glass rounded-3xl p-8 sm:p-12 border border-copper-500/10 min-h-[320px] flex flex-col justify-between overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                initial={{ opacity: 0, x: direction * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -direction * 60 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col gap-6"
              >
                <Stars count={review.rating} />

                <blockquote className="font-playfair text-xl sm:text-2xl text-white leading-relaxed">
                  &ldquo;{review.text}&rdquo;
                </blockquote>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-4 border-t border-white/10">
                  <div>
                    <p className="text-white font-inter font-semibold">{review.name}</p>
                    <p className="text-gray-400 text-sm font-inter mt-0.5">{review.role}</p>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-xs font-inter px-3 py-1.5 rounded-full bg-copper-500/10 text-copper-400 border border-copper-500/20">
                      {review.project}
                    </span>
                    <span className="text-xs font-inter px-3 py-1.5 rounded-full bg-white/5 text-gray-400">
                      {review.year}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between mt-8">
            {/* Dots */}
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > current ? 1 : -1);
                    setCurrent(i);
                  }}
                  className={`transition-all duration-300 rounded-full ${
                    i === current
                      ? "w-8 h-2 bg-copper-500"
                      : "w-2 h-2 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex gap-3">
              <button
                onClick={prev}
                className="w-11 h-11 rounded-full border border-white/10 hover:border-copper-500/50 flex items-center justify-center text-gray-400 hover:text-white transition-all duration-200 hover:bg-white/5"
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M11 4L6 9L11 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                onClick={next}
                className="w-11 h-11 rounded-full bg-copper-500 hover:bg-copper-400 flex items-center justify-center text-white transition-all duration-200 hover:shadow-lg hover:shadow-copper-500/30"
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M7 4L12 9L7 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Trust strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-16 flex flex-wrap justify-center gap-8 text-center"
        >
          {[
            { val: "4.9/5", label: "Google Bewertung" },
            { val: "143", label: "Bewertungen" },
            { val: "100%", label: "Weiterempfehlung" },
          ].map((item) => (
            <div key={item.label}>
              <p className="font-bebas text-3xl text-copper-400 tracking-wide">{item.val}</p>
              <p className="text-gray-500 text-xs font-inter tracking-wide mt-1">{item.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
