"use client";
import Image from "next/image";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Laura M.",
    location: "Barcelona",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
    text: "Llevaba años posponiendo arreglarme la sonrisa por miedo. Desde el primer momento me sentí en buenas manos. El resultado de mis carillas es increíble. No puedo dejar de sonreír.",
    treatment: "Carillas",
  },
  {
    name: "Jordi T.",
    location: "L'Eixample",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
    text: "Me pusieron dos implantes y el proceso fue mucho más sencillo de lo esperaba. El Dr. Vilanova tiene manos mágicas. La clínica es preciosa y el trato, de diez.",
    treatment: "Implantes",
  },
  {
    name: "Neus P.",
    location: "Gràcia",
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&q=80",
    text: "Empecé Invisalign con muchas dudas pero a los pocos meses ya notaba la diferencia. El equipo hace un seguimiento constante. El mejor dinero que he invertido en mí misma.",
    treatment: "Invisalign",
  },
  {
    name: "Marc R.",
    location: "Sant Gervasi",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
    text: "El blanqueamiento superó todas mis expectativas. En una sola sesión noté una diferencia enorme. El equipo fue muy profesional y me explicaron todo el proceso con detalle.",
    treatment: "Blanqueamiento",
  },
  {
    name: "Clara S.",
    location: "Sarrià",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80",
    text: "Llevé a mi hija de 7 años y la experiencia fue fantástica. La Dra. Roig tiene una paciencia increíble con los niños. Salió encantada y sin ningún miedo.",
    treatment: "Odontopediatría",
  },
  {
    name: "Àlex V.",
    location: "Poblenou",
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&q=80",
    text: "Primera visita gratuita y sin compromiso. Me presentaron un plan completo con precios transparentes. Empecé el tratamiento esa misma semana. Recomendadísimo.",
    treatment: "Diagnóstico",
  },
];

const Stars = () => (
  <div className="flex gap-0.5 mb-4">
    {[...Array(5)].map((_, i) => (
      <svg key={i} className="w-3.5 h-3.5 fill-amber-400" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

export default function Testimonials() {
  const doubled = [...testimonials, ...testimonials];

  return (
    <section id="testimonios" className="py-32 bg-[#F5F1EA] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-14">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#6B6B6B] mb-4">
            Testimonios
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-[#1A1A1A] leading-tight">
            Lo que dicen nuestros
            <br />
            <em className="italic text-[#2D5A4F]">pacientes</em>
          </h2>
        </motion.div>
      </div>

      {/* Marquee container — CSS mask creates seamless fade on both edges */}
      <div
        className="overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0px, black 120px, black calc(100% - 120px), transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0px, black 120px, black calc(100% - 120px), transparent 100%)",
        }}
      >
        <motion.div
          className="flex gap-5 py-4"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{ width: "max-content" }}
        >
          {doubled.map((t, i) => (
            <div
              key={i}
              className="w-[360px] shrink-0 bg-white rounded-3xl p-8 border border-stone-100 shadow-sm"
            >
              {/* Decorative quote */}
              <div className="font-serif text-7xl leading-none text-[#2D5A4F]/10 mb-2 select-none">
                &ldquo;
              </div>

              <Stars />
              <p className="text-[#1A1A1A] text-sm leading-relaxed mb-6 line-clamp-4">
                {t.text}
              </p>

              <div className="flex items-center gap-3 pt-5 border-t border-stone-50">
                <div className="relative w-10 h-10 rounded-full overflow-hidden bg-stone-100 shrink-0">
                  <Image
                    src={t.img}
                    alt={t.name}
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#1A1A1A] truncate">
                    {t.name}
                  </p>
                  <p className="text-xs text-[#6B6B6B]">{t.location}</p>
                </div>
                <span className="text-[10px] text-[#2D5A4F] bg-[#EAF4EE] rounded-full px-2.5 py-1 shrink-0">
                  {t.treatment}
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
