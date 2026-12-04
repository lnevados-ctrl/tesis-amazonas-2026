const SURVEY_URL = "https://forms.gle/oFdZxBpd3e3ECMDMA";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-[#F9F8F4]/95 backdrop-blur-md border-b border-[#1B365D]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <a href="#" className="flex items-center gap-3 group">
          <span className="w-9 h-9 rounded-md bg-[#1B365D] text-white flex items-center justify-center font-serif font-bold text-xs tracking-wider group-hover:bg-[#1F5146] transition-colors">
            UNT
          </span>
          <div className="leading-tight">
            <p className="text-sm font-bold text-[#1B365D] tracking-tight">
              Estudio Amazonas 2026
            </p>
            <p className="text-[11px] text-[#52606D] hidden sm:block">
              Posgrado en Gestión Pública • UNT
            </p>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#334E68]">
          <a href="#territorios" className="hover:text-[#1B365D] transition-colors">
            Territorios
          </a>
          <a href="#quien-investiga" className="hover:text-[#1B365D] transition-colors">
            Quién investiga
          </a>
          <a href="#evidencia" className="hover:text-[#1B365D] transition-colors">
            Evidencia
          </a>
          <a href="#anonimato" className="hover:text-[#1B365D] transition-colors">
            Anonimato
          </a>
          <a href="#resultados" className="hover:text-[#1B365D] transition-colors">
            Resultados
          </a>
        </nav>

        <a
          href={SURVEY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 bg-[#B83B4A] hover:bg-[#992E3C] text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-lg shadow-sm transition-colors"
        >
          <span>Llenar encuesta (4 min)</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}
