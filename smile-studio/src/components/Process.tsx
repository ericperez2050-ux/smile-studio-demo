import AnimatedSection from "./AnimatedSection";

const steps = [
  {
    number: "01",
    title: "Pide cita online",
    desc: "Elige día y hora en 2 minutos desde nuestra web o llamando al teléfono.",
  },
  {
    number: "02",
    title: "Diagnóstico gratuito",
    desc: "Exploración completa con radiografías panorámicas incluidas, sin compromiso.",
  },
  {
    number: "03",
    title: "Plan personalizado",
    desc: "Todas las opciones de tratamiento con precios claros y sin letra pequeña.",
  },
  {
    number: "04",
    title: "Tratamiento y seguimiento",
    desc: "Empezamos cuando tú decides. Revisiones para garantizar el resultado.",
  },
];

export default function Process() {
  return (
    <section id="proceso" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection className="mb-16">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#6B6B6B] mb-4">
            Cómo funciona
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-[#1A1A1A] leading-tight">
            Tu primera visita,
            <br />
            <em className="italic text-[#2D5A4F]">paso a paso</em>
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <AnimatedSection key={step.number} delay={i * 0.12}>
              <div className="relative">
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-5 left-[calc(3rem+1.5rem)] right-0 h-px bg-gradient-to-r from-[#A8D5BA] to-transparent" />
                )}
                <div className="w-10 h-10 rounded-full bg-[#EAF4EE] border border-[#A8D5BA]/30 flex items-center justify-center mb-6">
                  <span className="text-xs font-semibold text-[#2D5A4F]">
                    {step.number}
                  </span>
                </div>
                <h3 className="font-medium text-[#1A1A1A] text-base mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-[#6B6B6B] leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
