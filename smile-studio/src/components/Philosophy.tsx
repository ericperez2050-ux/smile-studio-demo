import Image from "next/image";
import AnimatedSection from "./AnimatedSection";

export default function Philosophy() {
  return (
    <section id="sobre" className="py-32 bg-[#F5F1EA] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* LEFT — Text */}
          <AnimatedSection>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#6B6B6B] mb-8">
              Filosofía
            </p>

            <blockquote className="font-serif text-4xl md:text-[2.8rem] text-[#2D5A4F] leading-tight mb-10">
              &ldquo;Cada sonrisa cuenta una historia única. Nosotros nos
              encargamos de que sea{" "}
              <em className="italic">hermosa.&rdquo;</em>
            </blockquote>

            <p className="text-[#6B6B6B] text-lg leading-relaxed max-w-md mb-10">
              Creemos que la odontología va más allá de los dientes. Es
              confianza, bienestar y una sonrisa que te cambia el día. Por eso
              cada tratamiento empieza con escucha activa y termina con
              resultados que superan expectativas.
            </p>

            <div className="flex items-center gap-4">
              <div className="h-px w-12 bg-[#2D5A4F]" />
              <p className="text-sm text-[#6B6B6B]">
                Dra. Marta Soler, Directora médica
              </p>
            </div>

            {/* Values row */}
            <div className="mt-12 grid grid-cols-3 gap-4">
              {[
                { n: "Escucha", d: "Antes de tratar" },
                { n: "Precisión", d: "En cada detalle" },
                { n: "Cuidado", d: "Siempre presente" },
              ].map((v) => (
                <div key={v.n} className="border-t border-[#2D5A4F]/20 pt-4">
                  <p className="text-sm font-semibold text-[#1A1A1A]">{v.n}</p>
                  <p className="text-xs text-[#6B6B6B] mt-1">{v.d}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>

          {/* RIGHT — Image */}
          <AnimatedSection delay={0.2} direction="right">
            <div className="relative">
              {/* Decorative frame */}
              <div className="absolute -bottom-5 -right-5 w-full h-full rounded-3xl border-2 border-[#A8D5BA]/40" />

              <div className="relative rounded-3xl overflow-hidden aspect-[3/4] shadow-2xl shadow-[#2D5A4F]/10">
                <Image
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=85"
                  alt="Clínica dental moderna — Smile Studio Barcelona"
                  fill
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/30 via-transparent to-transparent" />
              </div>

              {/* Small floating badge — inside the image frame */}
              <div className="absolute top-5 left-5 backdrop-blur-md bg-white/85 border border-white/60 rounded-2xl px-5 py-4 shadow-xl">
                <p className="text-2xl font-serif text-[#1A1A1A]">3.000+</p>
                <p className="text-xs text-[#6B6B6B] mt-0.5">Tratamientos</p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
