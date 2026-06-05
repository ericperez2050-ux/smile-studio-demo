"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "¿La primera visita es completamente gratuita?",
    a: "Sí. La primera visita incluye exploración oral completa, radiografía panorámica y diagnóstico personalizado sin ningún coste. Queremos que conozcas el equipo y te sientas cómodo antes de tomar cualquier decisión.",
  },
  {
    q: "¿Aceptáis financiación sin intereses?",
    a: "Ofrecemos financiación a medida desde 0% TAE en tratamientos superiores a 300 €. Trabajamos con varias entidades para adaptarnos a tu situación. En la primera visita te presentamos todas las opciones sin compromiso.",
  },
  {
    q: "¿Trabajáis con mutuas dentales?",
    a: "Colaboramos con las principales mutuas: Adeslas, DKV, Sanitas, Asisa, Mapfre y muchas más. Consúltanos con tu póliza y verificamos la cobertura antes de empezar.",
  },
  {
    q: "¿Cuánto dura un tratamiento de Invisalign?",
    a: "Depende del caso. Los tratamientos leves pueden completarse en 6–9 meses, mientras que casos complejos pueden requerir 12–24 meses. En la consulta de diagnóstico te damos un plan personalizado con el tiempo estimado.",
  },
  {
    q: "¿Es dolorosa la colocación de un implante dental?",
    a: "La intervención se realiza bajo anestesia local y es prácticamente indolora. Después puede haber algo de inflamación controlable con analgésicos convencionales. La mayoría de pacientes se sorprenden de lo sencillo que resulta.",
  },
  {
    q: "¿Con qué frecuencia debo hacer revisiones?",
    a: "Recomendamos revisiones cada 6 meses para mantener una salud bucodental óptima. Tu dentista indicará la pauta más adecuada según tu historial y tratamiento activo.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-32 bg-[#FAFAF7]">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#6B6B6B] mb-4">
            FAQ
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-[#1A1A1A] leading-tight">
            Preguntas
            <br />
            <em className="italic text-[#2D5A4F]">frecuentes</em>
          </h2>
        </motion.div>

        <div className="divide-y divide-stone-100">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
            >
              <button
                className="w-full flex items-center justify-between gap-6 py-7 text-left group"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span
                  className={`text-sm md:text-base font-medium transition-colors duration-200 ${
                    open === i ? "text-[#2D5A4F]" : "text-[#1A1A1A]"
                  }`}
                >
                  {faq.q}
                </span>
                <span
                  className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-300 ${
                    open === i
                      ? "bg-[#2D5A4F] border-[#2D5A4F] text-white"
                      : "border-stone-200 text-stone-400 group-hover:border-[#2D5A4F] group-hover:text-[#2D5A4F]"
                  }`}
                >
                  {open === i ? (
                    <Minus size={14} strokeWidth={2.5} />
                  ) : (
                    <Plus size={14} strokeWidth={2.5} />
                  )}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="text-sm text-[#6B6B6B] leading-relaxed pb-7 max-w-2xl">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
