"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const doctors = [
  {
    name: "Dra. Marta Soler",
    role: "Directora médica",
    specialty: "Especialista en estética dental",
    years: "15 años",
    img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=85",
  },
  {
    name: "Dr. Pau Vilanova",
    role: "Cirugía oral",
    specialty: "Implantología y cirugía maxilofacial",
    years: "12 años",
    img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=85",
  },
  {
    name: "Dra. Anna Roig",
    role: "Odontopediatra",
    specialty: "Especialista en odontología infantil",
    years: "8 años",
    img: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=600&q=85",
  },
];

export default function Team() {
  return (
    <section id="equipo" className="py-32 bg-[#FAFAF7]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8"
        >
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#6B6B6B] mb-4">
              El equipo
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-[#1A1A1A] leading-tight">
              Los mejores
              <br />
              <em className="italic text-[#2D5A4F]">especialistas</em>
            </h2>
          </div>
          <p className="text-[#6B6B6B] max-w-xs text-sm leading-relaxed">
            Formados en las mejores universidades de Europa. Comprometidos con
            la excelencia en cada tratamiento.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {doctors.map((doc, i) => (
            <motion.div
              key={doc.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.65, delay: i * 0.14 }}
              className="group text-center"
            >
              {/* Circular photo — B&W to color */}
              <div className="relative w-52 h-52 mx-auto mb-7">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#A8D5BA]/30 to-[#2D5A4F]/20 scale-110 group-hover:scale-125 transition-transform duration-700" />
                <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white shadow-xl">
                  <Image
                    src={doc.img}
                    alt={doc.name}
                    fill
                    sizes="208px"
                    className="object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-700"
                  />
                </div>

                {/* Years badge */}
                <div className="absolute -bottom-2 -right-2 bg-[#2D5A4F] text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg">
                  {doc.years}
                </div>
              </div>

              <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#2D5A4F]">
                {doc.role}
              </span>
              <h3 className="font-serif text-2xl text-[#1A1A1A] mt-2 mb-1">
                {doc.name}
              </h3>
              <p className="text-sm text-[#6B6B6B] mb-5">{doc.specialty}</p>

              <motion.a
                href="#contacto"
                whileHover={{ gap: "12px" }}
                className="inline-flex items-center gap-2 text-sm text-[#2D5A4F] font-medium group/link"
              >
                Ver perfil
                <ArrowRight
                  size={14}
                  className="group-hover/link:translate-x-1 transition-transform"
                />
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
