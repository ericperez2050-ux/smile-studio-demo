"use client";
import { motion } from "framer-motion";
import { Smile, Sparkles, Bone, Layers, Baby } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Service {
  icon: LucideIcon;
  name: string;
  desc: string;
  price: string;
  color: string;
  iconBg: string;
}

const otherServices: Service[] = [
  {
    icon: Smile,
    name: "Limpieza dental profesional",
    desc: "Sarro, manchas y bacteria eliminados con tecnología ultrasónica.",
    price: "desde 45 €",
    color: "#EAF4EE",
    iconBg: "#D4EDE1",
  },
  {
    icon: Sparkles,
    name: "Blanqueamiento LED",
    desc: "Hasta 8 tonos más blanco en una sola sesión.",
    price: "desde 250 €",
    color: "#FEF9EC",
    iconBg: "#FDE9A4",
  },
  {
    icon: Bone,
    name: "Implantes dentales",
    desc: "Titanio de grado médico. Estética natural garantizada.",
    price: "desde 800 €",
    color: "#F0F4FF",
    iconBg: "#D0DAFB",
  },
  {
    icon: Layers,
    name: "Carillas de porcelana",
    desc: "Transformación inmediata del color, forma y tamaño.",
    price: "desde 450 €/diente",
    color: "#FFF0F3",
    iconBg: "#FFDDE4",
  },
  {
    icon: Baby,
    name: "Odontopediatría",
    desc: "Dentistas especializados en los más pequeños.",
    price: "1ª visita gratis",
    color: "#F5EFFF",
    iconBg: "#E2D5FB",
  },
];

export default function Services() {
  return (
    <section id="servicios" className="py-32 bg-[#FAFAF7]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#6B6B6B] mb-4">
            Tratamientos
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-[#1A1A1A] leading-tight max-w-lg">
            Todo lo que necesita
            <br />
            <em className="italic text-[#2D5A4F]">tu sonrisa</em>
          </h2>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:grid-rows-[240px_240px_auto]">
          {/* ── FEATURED — Invisalign ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65 }}
            className="md:col-span-2 md:row-span-2 relative bg-[#2D5A4F] rounded-3xl p-10 flex flex-col justify-between overflow-hidden group cursor-default"
          >
            {/* Decorative arcs */}
            <div className="absolute right-0 top-0 w-72 h-72 rounded-full border border-white/5 translate-x-1/3 -translate-y-1/3" />
            <div className="absolute right-0 top-0 w-44 h-44 rounded-full border border-white/5 translate-x-1/4 -translate-y-1/4" />
            <div className="absolute -bottom-10 -left-10 w-60 h-60 rounded-full bg-white/[0.03]" />

            <div>
              <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center mb-8 group-hover:scale-105 transition-transform">
                <svg viewBox="0 0 24 24" fill="none" stroke="#A8D5BA" strokeWidth="1.5" className="w-7 h-7">
                  <path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18" />
                </svg>
              </div>

              <span className="inline-block text-[10px] uppercase tracking-[0.2em] text-[#A8D5BA]/70 mb-3">
                Más solicitado
              </span>
              <h3 className="font-serif text-3xl md:text-4xl text-white mb-4 leading-tight">
                Ortodoncia
                <br />
                <em className="italic">Invisalign</em>
              </h3>
              <p className="text-white/60 leading-relaxed max-w-sm text-sm">
                Alineadores transparentes casi imperceptibles que transforman
                tu sonrisa sin brackets. Cómodos, removibles y casi invisibles.
              </p>
            </div>

            <div className="flex items-center justify-between mt-8">
              <p className="text-[#A8D5BA] font-semibold text-xl">desde 2.500 €</p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-[#A8D5BA] text-[#1A1A1A] text-xs font-semibold px-5 py-2.5 rounded-full"
              >
                Pedir cita →
              </motion.div>
            </div>
          </motion.div>

          {/* ── SMALL CARDS ── */}
          {otherServices.map((service, i) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.08 + i * 0.07 }}
              whileHover={{ y: -5, scale: 1.01 }}
              className="group bg-white rounded-3xl p-7 border border-stone-100 hover:border-[#A8D5BA]/60 hover:shadow-lg hover:shadow-[#A8D5BA]/10 transition-all duration-300 cursor-default flex flex-col justify-between"
            >
              <div>
                <div
                  className="w-11 h-11 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform"
                  style={{ background: service.color }}
                >
                  <service.icon
                    size={20}
                    strokeWidth={1.5}
                    style={{ color: service.iconBg === "#D4EDE1" ? "#2D5A4F" : "#555" }}
                  />
                </div>
                <h3 className="font-medium text-[#1A1A1A] text-sm mb-2 leading-snug">
                  {service.name}
                </h3>
                <p className="text-xs text-[#6B6B6B] leading-relaxed">
                  {service.desc}
                </p>
              </div>
              <p className="text-xs font-semibold text-[#2D5A4F] mt-4">
                {service.price}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
