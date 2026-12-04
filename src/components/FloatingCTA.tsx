"use client";

import { useEffect, useState } from "react";

const SURVEY_URL = "https://forms.gle/oFdZxBpd3e3ECMDMA";

export function FloatingCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Pestaña lateral editorial en escritorio */}
      <a
        href={SURVEY_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Llenar la encuesta de investigación (4 minutos)"
        className="hidden lg:flex fixed right-0 top-1/2 -translate-y-1/2 z-40 bg-[#B83B4A] hover:bg-[#992E3C] text-white font-bold text-[11px] tracking-[0.16em] uppercase px-3.5 py-5 rounded-l-md shadow-xl transition-all hover:pr-4 items-center [writing-mode:vertical-rl] rotate-180"
      >
        Llenar Encuesta • 4 min
      </a>

      {/* Barra fija inferior en móvil */}
      <div
        className={`lg:hidden fixed bottom-0 inset-x-0 z-50 transition-transform duration-300 ${
          visible ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="bg-[#12243E]/95 backdrop-blur-md border-t border-white/15 px-4 py-3 flex items-center justify-between gap-3 shadow-2xl">
          <div className="text-white leading-tight">
            <p className="text-xs font-bold text-white">
              Encuesta de investigación • 4 min
            </p>
            <p className="text-[11px] text-slate-300">
              100% anónima • Sin DNI ni nombres
            </p>
          </div>
          <a
            href={SURVEY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-1.5 bg-[#B83B4A] hover:bg-[#992E3C] text-white font-bold text-xs px-4 py-2.5 rounded-lg shadow"
          >
            <span>Llenar ahora</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </>
  );
}
