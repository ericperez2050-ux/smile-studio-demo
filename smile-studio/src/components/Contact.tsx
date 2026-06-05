import AnimatedSection from "./AnimatedSection";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  return (
    <section id="contacto" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection className="mb-16">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#6B6B6B] mb-4">
            Dónde estamos
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-[#1A1A1A] leading-tight">
            Ven a vernos
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          <AnimatedSection delay={0.1}>
            <div className="flex flex-col gap-8">
              {[
                {
                  Icon: MapPin,
                  title: "Dirección",
                  content: (
                    <>
                      Carrer de Provença, 250, 3º 1ª<br />
                      08008 Barcelona<br />
                      (L&apos;Eixample Esquerra)
                    </>
                  ),
                },
                {
                  Icon: Phone,
                  title: "Teléfono",
                  content: (
                    <a href="tel:+34930000000" className="hover:text-[#2D5A4F] transition-colors">
                      +34 93 000 00 00
                    </a>
                  ),
                },
                {
                  Icon: Mail,
                  title: "Email",
                  content: (
                    <a href="mailto:hola@smilestudio.es" className="hover:text-[#2D5A4F] transition-colors">
                      hola@smilestudio.es
                    </a>
                  ),
                },
                {
                  Icon: Clock,
                  title: "Horario",
                  content: (
                    <div className="space-y-1">
                      <p>Lunes — Viernes: 9:00 – 20:00 h</p>
                      <p>Sábado: 9:00 – 14:00 h</p>
                      <p className="text-stone-400">Domingo: Cerrado</p>
                    </div>
                  ),
                },
              ].map(({ Icon, title, content }) => (
                <div key={title} className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#EAF4EE] flex items-center justify-center shrink-0 mt-0.5">
                    <Icon size={18} className="text-[#2D5A4F]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-medium text-[#1A1A1A] text-sm mb-1">{title}</p>
                    <div className="text-[#6B6B6B] text-sm leading-relaxed">{content}</div>
                  </div>
                </div>
              ))}

              <a
                href="#contacto"
                className="inline-flex w-fit bg-[#1A1A1A] text-white text-sm px-7 py-4 rounded-full hover:bg-[#2D5A4F] transition-all duration-300 hover:scale-[1.02] mt-2"
              >
                Pedir cita online
              </a>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2} className="h-full">
            <div className="rounded-3xl overflow-hidden border border-stone-100 shadow-sm h-96 md:h-full min-h-[22rem]">
              <iframe
                title="Mapa Smile Studio Barcelona"
                src="https://www.openstreetmap.org/export/embed.html?bbox=2.1482%2C41.3895%2C2.1620%2C41.3975&amp;layer=mapnik&amp;marker=41.3931%2C2.1551"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "22rem" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
