"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const timeline = [
  { year: "1987", event: "Gründung als Einzelbetrieb durch Karl Meister sen." },
  { year: "1995", event: "Erweiterung zum Meisterbetrieb, erste Großprojekte" },
  { year: "2003", event: "Umwandlung zur GmbH, 12 feste Mitarbeiter" },
  { year: "2012", event: "Spezialisierung auf Kupfereindeckung und Dachbegrünung" },
  { year: "2020", event: "Expansion, 24 Mitarbeiter, Zertifizierung nach ISO 9001" },
  { year: "2025", event: "Über 1.200 erfolgreich abgeschlossene Projekte" },
];

const qualities = [
  {
    icon: "🏅",
    title: "Meisterbetrieb",
    desc: "Staatlich anerkannter Dachdecker-Meisterbetrieb seit 1995",
  },
  {
    icon: "🔒",
    title: "10 Jahre Garantie",
    desc: "Handwerkergarantie auf alle ausgeführten Arbeiten",
  },
  {
    icon: "♻️",
    title: "Nachhaltig",
    desc: "Umweltfreundliche Materialien und Entsorgung",
  },
  {
    icon: "📋",
    title: "Festpreisangebot",
    desc: "Keine versteckten Kosten – Transparenz von Anfang an",
  },
];

export default function About() {
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const inViewLeft = useInView(leftRef, { once: true, margin: "-80px" });
  const inViewRight = useInView(rightRef, { once: true, margin: "-80px" });

  return (
    <section id="ueber-uns" className="py-28 bg-slate-950 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-copper-500/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Text */}
          <div ref={leftRef}>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={inViewLeft ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="inline-block text-copper-500 text-xs font-inter tracking-[0.3em] uppercase mb-4"
            >
              Über KRONENDACH
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inViewLeft ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-playfair text-4xl sm:text-5xl text-white mb-6 leading-tight"
            >
              Drei Generationen.{" "}
              <span className="text-copper-gradient">Eine Leidenschaft.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inViewLeft ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-gray-300 font-inter leading-relaxed mb-6"
            >
              Was 1987 in einer kleinen Garage in Sachsenhausen begann, ist heute einer der führenden Dachdeckerbetriebe der Rhein-Main-Region. Karl Meister gründete KRONENDACH mit einem einfachen Versprechen: jedes Dach so zu bauen, als wäre es sein eigenes.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inViewLeft ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.28 }}
              className="text-gray-400 font-inter leading-relaxed mb-10"
            >
              Heute führt sein Sohn Karl Meister jun. das Unternehmen mit 24 hochqualifizierten Fachkräften. Unser Team vereint traditionelles Handwerk mit modernster Technik – für Dächer, die Generationen überdauern.
            </motion.p>

            {/* Quality badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inViewLeft ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.36 }}
              className="grid grid-cols-2 gap-4 mb-10"
            >
              {qualities.map((q) => (
                <div
                  key={q.title}
                  className="flex items-start gap-3 p-4 rounded-xl bg-slate-900/60 border border-white/5"
                >
                  <span className="text-2xl">{q.icon}</span>
                  <div>
                    <p className="text-white text-sm font-inter font-medium">{q.title}</p>
                    <p className="text-gray-500 text-xs font-inter mt-0.5">{q.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>

            <motion.button
              initial={{ opacity: 0 }}
              animate={inViewLeft ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.45 }}
              onClick={() =>
                document.querySelector("#kontakt")?.scrollIntoView({ behavior: "smooth" })
              }
              className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-copper-500 hover:bg-copper-400 text-white font-inter font-medium transition-all duration-300 hover:shadow-lg hover:shadow-copper-500/30 hover:scale-105"
            >
              Gespräch vereinbaren
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 8H14M8 2L14 8L8 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.button>
          </div>

          {/* Right: Timeline */}
          <div ref={rightRef} className="lg:pt-12">
            <motion.div
              initial={{ opacity: 0 }}
              animate={inViewRight ? { opacity: 1 } : {}}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              {/* Timeline line */}
              <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-copper-500/60 via-copper-500/30 to-transparent" />

              <div className="space-y-6">
                {timeline.map((item, i) => (
                  <motion.div
                    key={item.year}
                    initial={{ opacity: 0, x: 30 }}
                    animate={inViewRight ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="flex gap-6 items-start"
                  >
                    {/* Dot */}
                    <div className="relative flex-shrink-0 mt-1.5">
                      <div className="w-3 h-3 rounded-full border-2 border-copper-500 bg-slate-950 relative z-10" />
                      {i === timeline.length - 1 && (
                        <div className="absolute inset-0 rounded-full bg-copper-500/30 animate-ping" />
                      )}
                    </div>

                    <div className="pb-6 border-b border-white/5 flex-1 last:border-0">
                      <span className="font-bebas text-2xl text-copper-400 tracking-widest">{item.year}</span>
                      <p className="text-gray-300 font-inter text-sm mt-1 leading-relaxed">{item.event}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
