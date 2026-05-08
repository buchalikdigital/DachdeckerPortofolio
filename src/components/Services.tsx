"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const services = [
  {
    img: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=500&q=80",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
        <path d="M4 28L20 8L36 28H4Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M12 28V20H28V28" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <rect x="16" y="22" width="8" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
    title: "Steildach",
    desc: "Klassische und moderne Steildächer in Schiefer, Ziegel und Betondachstein – präzise ausgeführt für maximale Langlebigkeit.",
    tag: "Ab 80 €/m²",
  },
  {
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=500&q=80",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
        <rect x="4" y="18" width="32" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" />
        <path d="M4 18H36" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="20" cy="10" r="4" stroke="currentColor" strokeWidth="1.5" />
        <path d="M20 14V18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: "Flachdach",
    desc: "Professionelle Abdichtungssysteme für Flachdächer mit Bitumen, EPDM oder PVC – auch für Terrassen und Carports.",
    tag: "Ab 65 €/m²",
  },
  {
    img: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=500&q=80",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
        <path d="M8 32C8 32 12 16 20 12C28 8 34 20 34 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M8 32L16 24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M34 20L28 28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="20" cy="28" r="4" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
    title: "Kupfereindeckung",
    desc: "Exklusive Eindeckung mit Kupfer- und Zinkblech für repräsentative Objekte – zeitlos schön und äußerst witterungsbeständig.",
    tag: "Premium",
  },
  {
    img: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=500&q=80",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
        <rect x="4" y="20" width="32" height="12" rx="2" stroke="currentColor" strokeWidth="1.8" />
        <path d="M8 20C8 16 10 10 14 10C16 10 17 12 18 14C19 16 20 18 22 18C24 18 25 14 28 12C30 10 33 12 34 16V20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="14" cy="8" r="2" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="26" cy="8" r="2" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    ),
    title: "Dachbegrünung",
    desc: "Extensive und intensive Dachbegrünung für mehr Nachhaltigkeit, bessere Dämmwerte und ein gesünderes Stadtklima.",
    tag: "Nachhaltig",
  },
  {
    img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=500&q=80",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
        <path d="M8 32V16L20 8L32 16V32H8Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M14 32V22H26V32" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M8 20L4 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M32 20L36 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M16 16H24" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
    title: "Dachsanierung",
    desc: "Komplette Sanierung und Instandsetzung bestehender Dächer – schnell, sauber und mit 10 Jahren Handwerkergarantie.",
    tag: "Garantiert",
  },
  {
    img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=500&q=80",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
        <rect x="12" y="10" width="16" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="M16 10V8M24 10V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <rect x="15" y="14" width="5" height="5" rx="0.5" stroke="currentColor" strokeWidth="1.3" />
        <path d="M8 32C8 28 10 26 14 26H26C30 26 32 28 32 32" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M20 24V26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: "Dachfenster",
    desc: "Einbau und Tausch von Dachfenstern aller Hersteller. Mehr Licht, bessere Belüftung, moderne Wärmedämmung inklusive.",
    tag: "Komplettservice",
  },
];

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
  img?: string;
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * 16;
    const y = -((e.clientX - rect.left) / rect.width - 0.5) * 16;
    setTilt({ x, y });
  };

  const onMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{
        transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: "transform 0.15s ease",
      }}
      className="group relative bg-slate-900 rounded-2xl overflow-hidden border border-white/5 hover:border-copper-500/30 cursor-default hover:shadow-2xl hover:shadow-copper-500/10 transition-shadow duration-300"
    >
      {/* Service image */}
      {service.img && (
        <div className="relative h-36 overflow-hidden">
          <img
            src={service.img}
            alt={service.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-900/90" />
        </div>
      )}

      {/* Hover glow */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-copper-500/0 to-copper-500/0 group-hover:from-copper-500/5 group-hover:to-transparent transition-all duration-500" />

      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden rounded-tr-2xl">
        <div className="absolute top-0 right-0 w-px h-8 bg-gradient-to-b from-copper-500/60 to-transparent group-hover:h-full transition-all duration-500" />
        <div className="absolute top-0 right-0 h-px w-8 bg-gradient-to-l from-copper-500/60 to-transparent group-hover:w-full transition-all duration-500" />
      </div>

      <div className="p-7">
      {/* Icon */}
      <div className="relative mb-6 text-copper-500 group-hover:text-copper-300 transition-colors duration-300 w-fit">
        <div className="absolute inset-0 bg-copper-500/10 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-150" />
        {service.icon}
      </div>

      {/* Tag */}
      <span className="inline-block text-[11px] font-inter font-medium tracking-widest uppercase text-copper-500/80 mb-3">
        {service.tag}
      </span>

      {/* Title */}
      <h3 className="font-playfair text-xl text-white mb-3 group-hover:text-copper-300 transition-colors duration-300">
        {service.title}
      </h3>

      {/* Desc */}
      <p className="text-gray-400 text-sm font-inter leading-relaxed">{service.desc}</p>

      {/* Arrow */}
      <div className="mt-6 flex items-center gap-2 text-copper-500/0 group-hover:text-copper-500 transition-all duration-300">
        <span className="text-xs font-inter font-medium tracking-wide">Mehr erfahren</span>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="group-hover:translate-x-1 transition-transform duration-200">
          <path d="M1 7H13M7 1L13 7L7 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      </div>{/* end p-7 */}
    </motion.div>
  );
}

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="leistungen" className="py-28 bg-slate-950 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-copper-500/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div ref={ref} className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block text-copper-500 text-xs font-inter tracking-[0.3em] uppercase mb-4"
          >
            Unsere Leistungen
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-playfair text-4xl sm:text-5xl text-white mb-5"
          >
            Alles aus einer{" "}
            <span className="text-copper-gradient">Meisterhand</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-gray-400 font-inter max-w-xl mx-auto leading-relaxed"
          >
            Von der Erstberatung bis zur Schlüsselübergabe – wir übernehmen jede Aufgabe rund ums Dach mit höchster Sorgfalt.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <ServiceCard key={s.title} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
