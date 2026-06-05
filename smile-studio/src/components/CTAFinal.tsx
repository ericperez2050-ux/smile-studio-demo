"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";

export default function CTAFinal() {
  return (
    <section className="relative py-36 bg-[#1A1A1A] overflow-hidden">
      {/* Animated background blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.07, 0.14, 0.07],
            x: [0, 40, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full blur-3xl"
          style={{ background: "#A8D5BA" }}
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.05, 0.1, 0.05],
            x: [0, -30, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 5 }}
          className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full blur-3xl"
          style={{ background: "#A8D5BA" }}
        />
      </div>

      {/* Subtle grid pattern overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75 }}
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block text-[10px] font-medium uppercase tracking-[0.25em] text-[#A8D5BA]/60 mb-8 border border-[#A8D5BA]/20 rounded-full px-4 py-2"
          >
            Primera visita gratuita
          </motion.span>

          <h2 className="font-serif text-5xl md:text-7xl text-white leading-tight mb-8">
            Empieza a{" "}
            <em className="italic text-[#A8D5BA]">sonreír</em>
            <br />
            hoy mismo
          </h2>

          <p className="text-stone-400 text-lg mb-14 max-w-md mx-auto leading-relaxed">
            Sin compromiso. Sin letra pequeña. Solo resultados que te
            cambian la cara.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center mb-10">
            {/* Glow CTA button */}
            <motion.div
              animate={{
                boxShadow: [
                  "0 0 0px 0px rgba(168,213,186,0)",
                  "0 0 40px 12px rgba(168,213,186,0.35)",
                  "0 0 0px 0px rgba(168,213,186,0)",
                ],
              }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              className="rounded-full"
            >
              <Link
                href="#contacto"
                className="group inline-flex items-center gap-3 bg-[#A8D5BA] text-[#1A1A1A] font-semibold text-base px-10 py-4 rounded-full hover:bg-[#7BC49A] transition-all duration-300 hover:scale-[1.03]"
              >
                Pedir cita gratis
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </motion.div>

            <Link
              href="tel:+34930000000"
              className="inline-flex items-center gap-2.5 text-stone-400 text-sm hover:text-white transition-colors"
            >
              <Phone size={15} />
              <span>+34 93 000 00 00</span>
            </Link>
          </div>

          <p className="text-stone-600 text-xs">
            Lun–Vie 9:00–20:00 h &ensp;·&ensp; Sáb 9:00–14:00 h
          </p>
        </motion.div>
      </div>
    </section>
  );
}
