"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";

const glassStats = [
  { value: "+200", label: "Pacientes felices" },
  { value: "4.9★", label: "Google" },
  { value: "15 años", label: "Experiencia" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-[#FAFAF7] flex items-center pt-16 overflow-hidden">
      {/* ── Aurora gradient blobs ── */}
      <div className="pointer-events-none select-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.25, 1], opacity: [0.18, 0.32, 0.18] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 -left-32 w-[600px] h-[600px] rounded-full blur-3xl"
          style={{ background: "#A8D5BA" }}
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1], x: [0, -30, 0], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 13, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute top-1/3 -right-24 w-[500px] h-[500px] rounded-full blur-3xl"
          style={{ background: "#F5C9A8" }}
        />
        <motion.div
          animate={{ scale: [1.1, 1, 1.1], y: [0, 30, 0], opacity: [0.08, 0.16, 0.08] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 6 }}
          className="absolute -bottom-20 left-1/3 w-[400px] h-[400px] rounded-full blur-3xl"
          style={{ background: "#F0E8C8" }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-16 md:py-20 w-full grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* ── LEFT ── */}
        <div>
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 bg-white/80 backdrop-blur-sm border border-white/80 rounded-full px-4 py-2 text-sm text-[#6B6B6B] mb-10 shadow-sm"
          >
            <Star size={13} className="fill-amber-400 text-amber-400" />
            <span>5.0&ensp;·&ensp;200+ pacientes felices</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="font-serif text-[clamp(3.4rem,8.5vw,7rem)] leading-[1.02] tracking-tight mb-8"
          >
            <span className="text-[#1A1A1A]">Tu sonrisa,</span>
            <br />
            <em className="italic text-[#2D5A4F]">nuestra obsesión.</em>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="text-lg text-[#6B6B6B] mb-10 max-w-sm leading-relaxed"
          >
            Odontología premium en el corazón de Barcelona. Diagnóstico
            gratuito, tratamientos personalizados y resultados que duran.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42 }}
            className="flex flex-wrap gap-3"
          >
            <Link
              href="#contacto"
              className="group inline-flex items-center gap-3 bg-[#1A1A1A] text-white text-sm px-7 py-4 rounded-full hover:bg-[#2D5A4F] transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-[#2D5A4F]/20"
            >
              Pedir cita gratis
              <motion.span
                className="flex items-center"
                initial={{ x: 0 }}
                whileHover={{ x: 4 }}
              >
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-200" />
              </motion.span>
            </Link>
            <Link
              href="#equipo"
              className="inline-flex items-center gap-2 border border-[#1A1A1A]/20 text-[#1A1A1A] text-sm px-7 py-4 rounded-full hover:border-[#1A1A1A] hover:bg-[#1A1A1A]/5 transition-all duration-300"
            >
              Conoce al equipo
            </Link>
          </motion.div>

          {/* Glass mini-stats below title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-12 flex flex-wrap gap-3"
          >
            {glassStats.map((s) => (
              <div
                key={s.label}
                className="backdrop-blur-md bg-white/70 border border-white/80 rounded-2xl px-5 py-3 shadow-sm"
              >
                <p className="text-sm font-semibold text-[#1A1A1A]">{s.value}</p>
                <p className="text-[11px] text-[#6B6B6B] mt-0.5">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ── RIGHT — floating image ── */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.18, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="relative"
        >
          {/* Floating animation wrapper */}
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            {/* Decorative accent circle behind image */}
            <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-[#A8D5BA]/30 to-transparent" />

            {/* Main image */}
            <div className="relative rounded-[2rem] overflow-hidden aspect-[4/5] shadow-2xl shadow-[#2D5A4F]/10">
              <Image
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=85"
                alt="Sonrisa premium — Smile Studio Barcelona"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              {/* Subtle overlay for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/20 via-transparent to-transparent" />
            </div>

            {/* Glass card — bottom left */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="absolute bottom-6 left-6 backdrop-blur-xl bg-white/80 border border-white/70 rounded-2xl px-5 py-4 shadow-xl"
            >
              <p className="text-[10px] uppercase tracking-widest text-[#6B6B6B] mb-1">
                Próxima cita
              </p>
              <p className="font-semibold text-[#1A1A1A] text-sm">Hoy — 17:30 h</p>
              <div className="mt-2 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[11px] text-emerald-600">Disponible</span>
              </div>
            </motion.div>

            {/* Glass card — top right */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.05 }}
              className="absolute -top-5 -right-5 backdrop-blur-xl bg-white/85 border border-white/70 rounded-2xl px-4 py-3 shadow-xl"
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#2D5A4F] flex items-center justify-center">
                  <Star size={14} className="fill-[#A8D5BA] text-[#A8D5BA]" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#1A1A1A]">5.0 Google</p>
                  <p className="text-[10px] text-[#6B6B6B]">200+ reseñas</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
