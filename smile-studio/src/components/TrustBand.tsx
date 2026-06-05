const logos = [
  "Colegio Oficial de Odontólogos",
  "Invisalign Diamond Provider",
  "Nobel Biocare Partner",
  "ISO 9001 Certificado",
  "ADA Member Practice",
];

export default function TrustBand() {
  return (
    <section className="border-b border-stone-100 bg-white py-7">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
          <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-stone-300 whitespace-nowrap">
            Reconocidos por
          </span>
          {logos.map((logo) => (
            <span
              key={logo}
              className="text-sm text-stone-300 font-medium whitespace-nowrap transition-colors duration-300 hover:text-[#2D5A4F]"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
