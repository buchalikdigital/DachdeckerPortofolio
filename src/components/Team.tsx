"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

const members = [
  {
    name: "Karl Meister jun.",
    role: "Geschäftsführer & Dachdeckermeister",
    initials: "KM",
    color: "#B87333",
    quote: "Jedes Dach ist ein Versprechen – und wir halten es.",
    bio: "Sohn des Firmengründers und seit 2010 Geschäftsführer. Staatl. geprüfter Dachdeckermeister mit Weiterbildung in Bauphysik. Leitet alle Großprojekte persönlich.",
    since: "Seit 2010",
    specialty: "Projektleitung, Steildach",
  },
  {
    name: "Lukas Braun",
    role: "Projektleiter & Flachdach-Spezialist",
    initials: "LB",
    color: "#8B6914",
    quote: "Ein gutes Flachdach sieht man nicht – es macht einfach dicht.",
    bio: "10 Jahre Erfahrung in der Flachdachabdichtung. Zertifizierter EPDM- und Bitumen-Fachbetrieb. Koordiniert alle Flachdachprojekte und Sanierungen.",
    since: "Seit 2014",
    specialty: "Flachdach, EPDM",
  },
  {
    name: "Anna Schäfer",
    role: "Kundenberatung & Projektkoordination",
    initials: "AS",
    color: "#9E6B45",
    quote: "Unser Ziel ist, dass Sie morgens gut schlafen – mit uns.",
    bio: "Erste Ansprechpartnerin für alle Kunden. Koordiniert Termine, Angebote und Projektabläufe. Ausgebildete Bautechnikerin mit Fokus auf Kundenkommunikation.",
    since: "Seit 2018",
    specialty: "Beratung, Koordination",
  },
  {
    name: "Markus Fischer",
    role: "Kupfer- & Klempner-Meister",
    initials: "MF",
    color: "#7A5230",
    quote: "Kupfer ist für die Ewigkeit – wenn man weiß, wie.",
    bio: "Einer der wenigen zertifizierten Kupferdach-Spezialisten in Hessen. Handwerk auf höchstem Niveau – jede Naht sitzt, jede Verbindung hält.",
    since: "Seit 2012",
    specialty: "Kupfer, Zinkblech",
  },
];

function MemberCard({ member, index }: { member: (typeof members)[0]; index: number }) {
  const [flipped, setFlipped] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="h-80 cursor-pointer"
      onClick={() => setFlipped(!flipped)}
      style={{ perspective: "1000px" }}
    >
      <div
        className="relative w-full h-full transition-transform duration-700"
        style={{
          transformStyle: "preserve-3d",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Front */}
        <div
          className="absolute inset-0 rounded-2xl bg-slate-900 border border-white/5 p-7 flex flex-col items-center justify-center text-center overflow-hidden"
          style={{ backfaceVisibility: "hidden" }}
        >
          {/* Gradient bg accent */}
          <div
            className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
            style={{ background: `linear-gradient(90deg, transparent, ${member.color}, transparent)` }}
          />

          {/* Avatar */}
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center text-white font-bebas text-3xl tracking-wider mb-5 relative"
            style={{ background: `linear-gradient(135deg, ${member.color}40, ${member.color}80)`, border: `2px solid ${member.color}50` }}
          >
            <div className="absolute inset-0 rounded-full" style={{ background: `radial-gradient(circle, ${member.color}20, transparent 70%)` }} />
            {member.initials}
          </div>

          <h3 className="font-playfair text-lg text-white mb-1">{member.name}</h3>
          <p className="text-xs font-inter text-gray-400 mb-4">{member.role}</p>

          <blockquote className="text-gray-400 text-sm font-inter italic leading-relaxed px-2">
            &ldquo;{member.quote}&rdquo;
          </blockquote>

          {/* Flip hint */}
          <div className="absolute bottom-4 right-4 opacity-30">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 8C2 4.686 4.686 2 8 2M14 8C14 11.314 11.314 14 8 14" stroke="white" strokeWidth="1.4" strokeLinecap="round" />
              <path d="M12 0L8 4L12 4L12 0Z" fill="white" />
              <path d="M4 16L8 12L4 12L4 16Z" fill="white" />
            </svg>
          </div>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 rounded-2xl p-7 flex flex-col justify-between overflow-hidden"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            background: `linear-gradient(135deg, ${member.color}20, #2D3436)`,
            border: `1px solid ${member.color}30`,
          }}
        >
          <div>
            <p className="text-xs font-inter tracking-widest uppercase mb-1" style={{ color: member.color }}>
              {member.since}
            </p>
            <h3 className="font-playfair text-xl text-white mb-4">{member.name}</h3>
            <p className="text-gray-300 text-sm font-inter leading-relaxed">{member.bio}</p>
          </div>

          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-inter font-medium"
            style={{ background: `${member.color}20`, color: member.color, border: `1px solid ${member.color}30` }}
          >
            {member.specialty}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Team() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="team" className="py-28 bg-slate-950 relative overflow-hidden">
      {/* Decorative right glow */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-copper-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div ref={ref} className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-block text-copper-500 text-xs font-inter tracking-[0.3em] uppercase mb-4"
          >
            Das Team
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-playfair text-4xl sm:text-5xl text-white mb-4"
          >
            Menschen, denen Sie{" "}
            <span className="text-copper-gradient">vertrauen können</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-gray-400 font-inter max-w-md mx-auto"
          >
            Klicken Sie auf eine Karte, um mehr über unser Team zu erfahren.
          </motion.p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {members.map((m, i) => (
            <MemberCard key={m.name} member={m} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
