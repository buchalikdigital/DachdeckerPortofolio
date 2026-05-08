"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence, LayoutGroup } from "framer-motion";

type Category = "alle" | "steildach" | "flachdach" | "kupfer" | "begruenung";

const projects = [
  { id: 1, title: "Villa Sachsenhausen", sub: "Komplette Neueindeckung in Schiefer", cat: "steildach" as Category, year: "2024", size: "large", img: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=900&q=80" },
  { id: 2, title: "Bürokomplex Westend", sub: "EPDM-Flachdachabdichtung, 2.800 m²", cat: "flachdach" as Category, year: "2024", size: "small", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80" },
  { id: 3, title: "Gründerzeitvilla Bornheim", sub: "Kupfereindeckung & historische Sanierung", cat: "kupfer" as Category, year: "2023", size: "small", img: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=600&q=80" },
  { id: 4, title: "Hotel Taunus", sub: "Dachbegrünung extensiv, 1.400 m²", cat: "begruenung" as Category, year: "2023", size: "large", img: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=900&q=80" },
  { id: 5, title: "Wohnanlage Rödelheim", sub: "Steildach-Sanierung, Ziegel-Neueindeckung", cat: "steildach" as Category, year: "2023", size: "small", img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=600&q=80" },
  { id: 6, title: "Stadthaus Nordend", sub: "Kupferspenglerarbeiten & Gauben", cat: "kupfer" as Category, year: "2022", size: "small", img: "https://images.unsplash.com/photo-1513694203232-719a280e0f45?auto=format&fit=crop&w=600&q=80" },
  { id: 7, title: "Logistikzentrum Heddernheim", sub: "Bitumenabdichtung, Lichtbänder, 5.000 m²", cat: "flachdach" as Category, year: "2022", size: "large", img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80" },
  { id: 8, title: "Kita Bockenheim", sub: "Intensive Dachbegrünung mit Spielbereich", cat: "begruenung" as Category, year: "2022", size: "small", img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80" },
  { id: 9, title: "Penthouse Sachsenhausen", sub: "Flachdach mit Dachterrasse, EPDM", cat: "flachdach" as Category, year: "2021", size: "small", img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=600&q=80" },
];

const filters: { key: Category; label: string }[] = [
  { key: "alle", label: "Alle Projekte" },
  { key: "steildach", label: "Steildach" },
  { key: "flachdach", label: "Flachdach" },
  { key: "kupfer", label: "Kupfer" },
  { key: "begruenung", label: "Begrünung" },
];

const catColors: Record<string, string> = {
  steildach: "#B87333",
  flachdach: "#7A9E9F",
  kupfer: "#D4956A",
  begruenung: "#6B8E6E",
};

const catGradients: Record<string, string> = {
  steildach: "from-orange-900/60 to-slate-900",
  flachdach: "from-teal-900/60 to-slate-900",
  kupfer: "from-amber-900/60 to-slate-900",
  begruenung: "from-green-900/60 to-slate-900",
};

function ProjectCard({ project }: { project: (typeof projects)[0] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={`relative rounded-2xl overflow-hidden cursor-pointer group ${
        project.size === "large" ? "sm:col-span-2" : ""
      }`}
      style={{ minHeight: project.size === "large" ? "280px" : "220px" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Background image */}
      <div
        className={`absolute inset-0 transition-transform duration-700 ${hovered ? "scale-110" : "scale-100"}`}
        style={{
          backgroundImage: `url(${project.img})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      {/* Dark gradient overlay for readability */}
      <div
        className={`absolute inset-0 transition-opacity duration-300`}
        style={{
          background: `linear-gradient(to top, rgba(10,12,14,0.92) 0%, rgba(10,12,14,0.55) 50%, rgba(10,12,14,0.25) 100%)`,
        }}
      />
      {/* Subtle category colour tint */}
      <div
        className="absolute inset-0 opacity-20"
        style={{ background: `linear-gradient(135deg, ${catColors[project.cat]}40, transparent 60%)` }}
      />

      {/* Copper accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5 transition-all duration-300"
        style={{ background: hovered ? catColors[project.cat] : "transparent" }}
      />

      {/* Content */}
      <div className="relative h-full p-7 flex flex-col justify-between">
        <div className="flex items-start justify-between">
          <span
            className="text-xs font-inter font-medium px-2.5 py-1 rounded-full uppercase tracking-widest"
            style={{
              background: `${catColors[project.cat]}20`,
              color: catColors[project.cat],
              border: `1px solid ${catColors[project.cat]}40`,
            }}
          >
            {project.cat === "begruenung" ? "Begrünung" : project.cat.charAt(0).toUpperCase() + project.cat.slice(1)}
          </span>
          <span className="text-gray-500 text-xs font-inter">{project.year}</span>
        </div>

        <div>
          <h3 className="font-playfair text-xl text-white mb-1.5 group-hover:text-copper-300 transition-colors duration-300">
            {project.title}
          </h3>
          <p className="text-gray-400 text-sm font-inter">{project.sub}</p>
        </div>

        {/* Hover arrow */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: hovered ? 1 : 0, x: hovered ? 0 : -10 }}
          className="absolute bottom-6 right-6"
        >
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ background: catColors[project.cat] }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 8H14M8 2L14 8L8 14" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState<Category>("alle");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const filtered = active === "alle" ? projects : projects.filter((p) => p.cat === active);

  return (
    <section id="projekte" className="py-28 bg-slate-950 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(184,115,51,0.06)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div ref={ref} className="mb-12">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-8">
            <div>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                className="inline-block text-copper-500 text-xs font-inter tracking-[0.3em] uppercase mb-4"
              >
                Referenzen
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 }}
                className="font-playfair text-4xl sm:text-5xl text-white"
              >
                Projekte, die{" "}
                <span className="text-copper-gradient">überzeugen</span>
              </motion.h2>
            </div>

            {/* Filter Tabs */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="flex flex-wrap gap-2"
            >
              {filters.map((f) => (
                <button
                  key={f.key}
                  onClick={() => setActive(f.key)}
                  className={`px-4 py-2 rounded-full text-sm font-inter font-medium transition-all duration-300 ${
                    active === f.key
                      ? "bg-copper-500 text-white shadow-lg shadow-copper-500/30"
                      : "bg-slate-900 text-gray-400 hover:text-white hover:bg-slate-800 border border-white/5"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Grid */}
        <LayoutGroup>
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence mode="popLayout">
              {filtered.map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-12"
        >
          <p className="text-gray-400 font-inter mb-5">
            Bereit für Ihr nächstes Projekt? Wir freuen uns auf Ihre Anfrage.
          </p>
          <button
            onClick={() => document.querySelector("#kontakt")?.scrollIntoView({ behavior: "smooth" })}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-copper-500/40 text-copper-400 hover:bg-copper-500 hover:text-white font-inter font-medium transition-all duration-300 hover:border-copper-500"
          >
            Jetzt anfragen
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 8H14M8 2L14 8L8 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
