"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

type FormState = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [status, setStatus] = useState<FormState>("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500));
    setStatus("success");
  };

  const inputClass =
    "w-full bg-slate-900/60 border border-white/10 focus:border-copper-500/60 text-white placeholder-gray-600 rounded-xl px-4 py-3.5 text-sm font-inter outline-none transition-all duration-200 focus:shadow-[0_0_0_3px_rgba(184,115,51,0.12)]";

  const contactItems = [
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M3 5C3 3.895 3.895 3 5 3H7.279C7.731 3 8.13 3.287 8.274 3.718L9.268 6.703C9.432 7.198 9.216 7.738 8.757 7.97L7.197 8.779C8.067 10.644 9.356 11.933 11.221 12.803L12.03 11.243C12.262 10.784 12.802 10.568 13.297 10.732L16.282 11.726C16.713 11.87 17 12.27 17 12.721V15C17 16.105 16.105 17 15 17C8.373 17 3 11.627 3 5Z" stroke="#B87333" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      label: "Telefon",
      value: "+49 69 1234 5678",
      link: "tel:+496912345678",
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M3 6L10 11L17 6M3 6C3 5.448 3.448 5 4 5H16C16.552 5 17 5.448 17 6V14C17 14.552 16.552 15 16 15H4C3.448 15 3 14.552 3 14V6Z" stroke="#B87333" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      label: "E-Mail",
      value: "info@kronendach.de",
      link: "mailto:info@kronendach.de",
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M10 2C7.239 2 5 4.239 5 7C5 11.375 10 18 10 18C10 18 15 11.375 15 7C15 4.239 12.761 2 10 2Z" stroke="#B87333" strokeWidth="1.5" />
          <circle cx="10" cy="7" r="2" stroke="#B87333" strokeWidth="1.5" />
        </svg>
      ),
      label: "Adresse",
      value: "Dachstraße 12, 60594 Frankfurt am Main",
      link: "#",
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <circle cx="10" cy="10" r="7" stroke="#B87333" strokeWidth="1.5" />
          <path d="M10 6V10L13 13" stroke="#B87333" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ),
      label: "Öffnungszeiten",
      value: "Mo–Fr: 7:00–18:00 · Sa: 8:00–13:00",
      link: "#",
    },
  ];

  return (
    <section id="kontakt" className="py-28 bg-slate-950 relative overflow-hidden">
      {/* Animated particle background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-copper-500/30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -40, 0],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              delay: Math.random() * 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-copper-500/30 to-transparent" />

      <div ref={ref} className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-block text-copper-500 text-xs font-inter tracking-[0.3em] uppercase mb-4"
          >
            Kontakt
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-playfair text-4xl sm:text-5xl text-white mb-4"
          >
            Bereit für Ihr{" "}
            <span className="text-copper-gradient">Traum-Dach?</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-gray-400 font-inter max-w-md mx-auto"
          >
            Kostenlose Erstberatung, Angebot binnen 48 Stunden – wir melden uns bei Ihnen.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            <div className="glass rounded-2xl p-7 border border-copper-500/10 flex-1">
              <h3 className="font-playfair text-xl text-white mb-6">Erreichen Sie uns</h3>
              <div className="space-y-5">
                {contactItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.link}
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-copper-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-copper-500/20 transition-colors duration-200">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs font-inter uppercase tracking-wider mb-0.5">{item.label}</p>
                      <p className="text-white text-sm font-inter group-hover:text-copper-300 transition-colors duration-200">{item.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Emergency badge */}
            <div className="rounded-2xl p-5 border border-copper-500/20 bg-copper-500/5">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
                <span className="text-red-400 text-xs font-inter font-semibold uppercase tracking-widest">24h Notfalldienst</span>
              </div>
              <p className="text-gray-300 text-sm font-inter">Sturmschäden & Wassereintritt – wir sind rund um die Uhr erreichbar.</p>
              <a
                href="tel:+496912345678"
                className="inline-flex items-center gap-2 mt-3 text-copper-400 text-sm font-inter font-medium hover:text-copper-300 transition-colors"
              >
                Jetzt anrufen
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M1 7H13M7 1L13 7L7 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.35 }}
            className="lg:col-span-3"
          >
            <div className="glass rounded-2xl p-7 sm:p-10 border border-white/5">
              {status === "success" ? (
                <div className="flex flex-col items-center justify-center h-full py-16 text-center">
                  <div className="w-20 h-20 rounded-full bg-copper-500/20 flex items-center justify-center mb-6">
                    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                      <path d="M8 18L15 25L28 11" stroke="#B87333" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h3 className="font-playfair text-2xl text-white mb-2">Vielen Dank!</h3>
                  <p className="text-gray-400 font-inter">Ihre Nachricht wurde gesendet. Wir melden uns innerhalb von 48 Stunden bei Ihnen.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-inter text-gray-400 uppercase tracking-wider mb-2">Name *</label>
                      <input
                        required
                        type="text"
                        placeholder="Max Mustermann"
                        className={inputClass}
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-inter text-gray-400 uppercase tracking-wider mb-2">E-Mail *</label>
                      <input
                        required
                        type="email"
                        placeholder="max@beispiel.de"
                        className={inputClass}
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-inter text-gray-400 uppercase tracking-wider mb-2">Telefon</label>
                      <input
                        type="tel"
                        placeholder="+49 69 000 0000"
                        className={inputClass}
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-inter text-gray-400 uppercase tracking-wider mb-2">Leistung</label>
                      <select
                        className={inputClass + " appearance-none cursor-pointer"}
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                      >
                        <option value="">Bitte wählen…</option>
                        <option>Steildach</option>
                        <option>Flachdach</option>
                        <option>Kupfereindeckung</option>
                        <option>Dachbegrünung</option>
                        <option>Dachsanierung</option>
                        <option>Dachfenster</option>
                        <option>Sonstiges</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-inter text-gray-400 uppercase tracking-wider mb-2">Nachricht *</label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Beschreiben Sie Ihr Projekt – Fläche, Dachtyp, gewünschter Termin…"
                      className={inputClass + " resize-none"}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />
                  </div>

                  <div className="flex items-start gap-3">
                    <input type="checkbox" required id="dsgvo" className="mt-1 accent-copper-500" />
                    <label htmlFor="dsgvo" className="text-gray-500 text-xs font-inter leading-relaxed">
                      Ich stimme der Verarbeitung meiner Daten gemäß der{" "}
                      <span className="text-copper-400 hover:text-copper-300 cursor-pointer">Datenschutzerklärung</span>{" "}
                      zu.
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full py-4 rounded-xl bg-copper-500 hover:bg-copper-400 disabled:opacity-70 text-white font-inter font-semibold text-base transition-all duration-300 hover:shadow-xl hover:shadow-copper-500/30 hover:scale-[1.02] flex items-center justify-center gap-3"
                  >
                    {status === "loading" ? (
                      <>
                        <svg className="animate-spin" width="18" height="18" viewBox="0 0 18 18" fill="none">
                          <circle cx="9" cy="9" r="7" stroke="white" strokeWidth="2" strokeDasharray="32" strokeDashoffset="12" />
                        </svg>
                        Wird gesendet…
                      </>
                    ) : (
                      <>
                        Anfrage senden
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                          <path d="M2 9H16M10 3L16 9L10 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
