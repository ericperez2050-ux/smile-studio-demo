"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { useState, useRef, useCallback } from "react";
import { ChevronsLeftRight } from "lucide-react";

interface Case {
  before: string;
  after: string;
  treatment: string;
  duration: string;
}

const cases: Case[] = [
  {
    // Smiling woman — natural → bright smile
    before: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80",
    after:  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
    treatment: "Carillas de porcelana",
    duration: "2 sesiones",
  },
  {
    // Woman portrait — warm → confident
    before: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
    after:  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=600&q=80",
    treatment: "Blanqueamiento LED",
    duration: "1 sesión",
  },
  {
    // Man portrait — natural → bright
    before: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    after:  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
    treatment: "Invisalign",
    duration: "12 meses",
  },
];

function Slider({ c }: { c: Case }) {
  const [pos, setPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const calcPos = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setPos(Math.max(5, Math.min(95, ((clientX - rect.left) / rect.width) * 100)));
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative aspect-[4/3] rounded-2xl overflow-hidden cursor-col-resize select-none touch-none"
      onMouseDown={() => { isDragging.current = true; }}
      onMouseUp={() => { isDragging.current = false; }}
      onMouseLeave={() => { isDragging.current = false; }}
      onMouseMove={(e) => { if (isDragging.current) calcPos(e.clientX); }}
      onTouchMove={(e) => calcPos(e.touches[0].clientX)}
      role="slider"
      aria-label={`Comparador: ${c.treatment}`}
      aria-valuenow={pos}
      aria-valuemin={5}
      aria-valuemax={95}
    >
      {/* AFTER (full background) */}
      <Image
        src={c.after}
        alt={`Después — ${c.treatment}`}
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        className="object-cover object-top"
        draggable={false}
      />

      {/* BEFORE (clipped left side) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <Image
          src={c.before}
          alt={`Antes — ${c.treatment}`}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover object-top brightness-90 saturate-75"
          draggable={false}
        />
      </div>

      {/* Divider */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-white/90 shadow-[0_0_16px_rgba(0,0,0,0.25)]"
        style={{ left: `${pos}%` }}
      >
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-2xl flex items-center justify-center">
          <ChevronsLeftRight size={16} className="text-[#1A1A1A]" strokeWidth={2} />
        </div>
      </div>

      <span className="absolute top-4 left-4 text-[10px] font-semibold uppercase tracking-widest text-white bg-[#1A1A1A]/50 backdrop-blur-sm rounded-full px-3 py-1.5 pointer-events-none">
        Antes
      </span>
      <span className="absolute top-4 right-4 text-[10px] font-semibold uppercase tracking-widest text-white bg-[#2D5A4F]/80 backdrop-blur-sm rounded-full px-3 py-1.5 pointer-events-none">
        Después
      </span>
    </div>
  );
}

export default function BeforeAfter() {
  return (
    <section id="resultados" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#6B6B6B] mb-4">
            Casos reales
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-[#1A1A1A] leading-tight">
            Resultados que
            <br />
            <em className="italic text-[#2D5A4F]">hablan por sí solos</em>
          </h2>
          <p className="text-[#6B6B6B] mt-4 text-sm">
            Arrastra la barra central para ver el antes y el después.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {cases.map((c, i) => (
            <motion.div
              key={c.treatment}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.65, delay: i * 0.1 }}
            >
              <Slider c={c} />
              <div className="mt-4 flex items-center justify-between gap-3 px-1">
                {/* min-w-0 + truncate fixes the "...rcelana" overflow */}
                <p className="text-sm font-medium text-[#1A1A1A] min-w-0 truncate">
                  {c.treatment}
                </p>
                <span className="shrink-0 text-xs text-[#6B6B6B] bg-stone-50 border border-stone-100 rounded-full px-3 py-1">
                  {c.duration}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
