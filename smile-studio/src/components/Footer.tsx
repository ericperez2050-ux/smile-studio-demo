import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#1A1A1A] text-stone-400 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <span className="font-serif text-2xl text-white block mb-4">
              Smile Studio
            </span>
            <p className="text-sm leading-relaxed text-stone-500 max-w-xs">
              Odontología premium en el corazón de Barcelona. Tu sonrisa es
              nuestra obsesión.
            </p>
            <div className="flex gap-3 mt-6">
              {[
                {
                  label: "Instagram",
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  ),
                },
                {
                  label: "Facebook",
                  icon: (
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  ),
                },
              ].map(({ label, icon }) => (
                <a
                  key={label}
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-stone-700 flex items-center justify-center hover:border-[#A8D5BA] hover:text-[#A8D5BA] transition-all duration-300"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-stone-500 mb-5">
              Clínica
            </p>
            <ul className="space-y-3">
              {["Servicios", "El equipo", "Resultados", "Blog", "Contacto"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-sm text-stone-500 hover:text-white transition-colors duration-200">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-stone-500 mb-5">
              Legal
            </p>
            <ul className="space-y-3">
              {["Aviso legal", "Política de privacidad", "Cookies", "Consentimiento"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-sm text-stone-500 hover:text-white transition-colors duration-200">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-stone-600">
            © {year} Smile Studio Barcelona. Todos los derechos reservados.
          </p>
          <p className="text-xs text-stone-700">
            Carrer de Provença, 250 · 08008 Barcelona
          </p>
        </div>
      </div>
    </footer>
  );
}
