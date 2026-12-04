import { Navbar } from "@/components/Navbar";
import { FloatingCTA } from "@/components/FloatingCTA";
import { ResultsForm } from "@/components/ResultsForm";

const SURVEY_URL = "https://forms.gle/oFdZxBpd3e3ECMDMA";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F9F8F4] text-[#17212B]">
      <Navbar />
      <FloatingCTA />

      <main className="flex-1">
        {/* ================================================================= */}
        {/* 1. HERO EDITORIAL FULL-BLEED — ALTO CONTRASTE + ÉNFASIS ENCUESTA  */}
        {/* ================================================================= */}
        <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-[#12243E]">
          <img
            src="/images/hero-maranon.jpg"
            alt="Cuenca del Río Marañón atravesando la región Amazonas, Perú"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          {/* Veladura oscura de alto contraste para lectura impecable */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0E1E34]/95 via-[#12243E]/82 to-[#12243E]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E1E34]/90 via-transparent to-[#0E1E34]/40" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 w-full">
            <div className="max-w-3xl">
              <p className="inline-block text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-slate-200 border-l-4 border-[#B83B4A] pl-3.5 mb-6">
                Investigación de Posgrado • Universidad Nacional de Trujillo (UNT) • Amazonas 2026
              </p>

              <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.4rem] font-black text-white leading-[1.14] tracking-tight mb-6 drop-shadow">
                Tu voz cuenta para cuidar a quienes cuidan a Amazonas
              </h1>

              <p className="text-base sm:text-xl text-slate-100 leading-relaxed mb-9 max-w-2xl">
                Estudio científico sobre{" "}
                <strong className="text-white">Burnout e intención de rotación</strong> en los
                servidores públicos de Programas Sociales (MIDIS, MIMP) y gobiernos locales desde la{" "}
                <strong className="text-white">Selva Norte fluvial</strong> hasta la{" "}
                <strong className="text-white">Sierra Sur andina</strong>.
              </p>

              {/* CTA PRINCIPAL CON MÁXIMO ÉNFASIS */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-12">
                <a
                  href={SURVEY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#B83B4A] hover:bg-[#992E3C] text-white font-bold text-base sm:text-lg px-8 py-4.5 rounded-xl shadow-2xl ring-2 ring-white/25 transition-all hover:-translate-y-0.5"
                >
                  <span>Llenar la encuesta de investigación (4 min)</span>
                  <span aria-hidden="true">↗</span>
                </a>

                <a
                  href="#territorios"
                  className="inline-flex items-center justify-center bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white font-semibold text-sm sm:text-base px-6 py-4 rounded-xl border border-white/35 transition-colors"
                >
                  Conocer el estudio ↓
                </a>
              </div>

              {/* Franja tipográfica limpia de datos clave */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-white/25">
                <div>
                  <p className="font-serif text-xl sm:text-2xl font-bold text-white">~4 min</p>
                  <p className="text-xs text-slate-200 mt-1">Desde celular o PC</p>
                </div>
                <div>
                  <p className="font-serif text-xl sm:text-2xl font-bold text-white">100%</p>
                  <p className="text-xs text-slate-200 mt-1">Anónimo y sin DNI</p>
                </div>
                <div>
                  <p className="font-serif text-xl sm:text-2xl font-bold text-white">200+</p>
                  <p className="text-xs text-slate-200 mt-1">Meta al 9 de diciembre</p>
                </div>
                <div>
                  <p className="font-serif text-xl sm:text-2xl font-bold text-white">ODS 3 y 8</p>
                  <p className="text-xs text-slate-200 mt-1">Salud y Trabajo Decente</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 2. CITA EDITORIAL DE APERTURA (Planteamiento de la Tesis UNT)     */}
        {/* ================================================================= */}
        <section className="bg-white border-b border-[#1B365D]/12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#1F5146] mb-4">
              El rostro humano del Estado en territorio
            </p>
            <blockquote className="font-serif text-xl sm:text-2xl text-[#1B365D] leading-relaxed font-normal">
              &ldquo;Un servidor público en contextos amazónicos es, a menudo, el único
              representante del Estado en zonas remotas. Cuando el agotamiento crónico deriva en
              rotación constante, no solo se pierde capital humano: se interrumpe la confianza
              construida durante años con las familias más vulnerables.&rdquo;
            </blockquote>
            <p className="text-xs text-[#52606D] mt-5">
              Planteamiento del Problema • Tesis de Maestría en Gestión Pública y Desarrollo Local
              (UNT, 2026)
            </p>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 3. REPORTAJE FOTOGRÁFICO EN 3 FRANJAS TERRITORIALES               */}
        {/* ================================================================= */}
        <section id="territorios" className="py-16 sm:py-24 bg-[#F9F8F4]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-14">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1F5146] mb-2.5">
                De la Selva Norte a la Sierra Sur
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1B365D] leading-tight mb-4">
                Tres pisos ecológicos, un mismo desgaste silencioso para el servidor público
              </h2>
              <p className="text-[#486581] text-base sm:text-lg leading-relaxed">
                Amazonas reúne selva baja fluvial, ceja de selva nubosa y sierra altoandina. Cada
                territorio impone exigencias físicas, logísticas y emocionales concretas que esta
                investigación documenta con rigor científico.
              </p>
            </div>

            <div className="space-y-20">
              {/* FRANJA 01: ZONA NORTE — SELVA BAJA FLUVIAL */}
              <article className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7 relative">
                  <div className="overflow-hidden rounded-2xl shadow-md border border-[#1B365D]/12">
                    <img
                      src="/images/norte-imaza-rio.jpg"
                      alt="Río Marañón en el corredor fluvial de Imaza, norte de la región Amazonas"
                      className="w-full h-[300px] sm:h-[420px] object-cover"
                    />
                  </div>
                  <div className="hidden sm:block absolute -bottom-5 -right-4 w-48 rounded-xl overflow-hidden border-4 border-[#F9F8F4] shadow-lg bg-white">
                    <img
                      src="/images/comunidad-awajun-wampis.jpg"
                      alt="Integrantes de las naciones Awajún y Wampis en Amazonas"
                      className="w-full h-28 object-cover"
                    />
                    <p className="text-[11px] font-bold text-[#1B365D] px-2.5 py-1.5">
                      Naciones Awajún y Wampis
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B83B4A] mb-2">
                    01 / Zona Norte • Selva Baja Fluvial
                  </p>
                  <p className="text-xs font-semibold text-[#52606D] mb-3">
                    Condorcanqui y Bagua (Nieva, Cenepa, Río Santiago, Imaza)
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1B365D] leading-snug mb-4">
                    Rutas fluviales, aislamiento logístico y confianza intercultural
                  </h3>
                  <p className="text-[#486581] text-sm sm:text-base leading-relaxed mb-4">
                    En el norte amazónico, el aislamiento geográfico opera como un{" "}
                    <strong className="text-[#17212B]">estresor psicológico persistente</strong>.
                    Los gestores y especialistas recorren horas en bote por los ríos Marañón, Nieva
                    y Cenepa con conectividad intermitente y alta demanda de protección social.
                  </p>
                  <p className="text-[#486581] text-sm sm:text-base leading-relaxed">
                    Cuando un servidor sensibilizado se agota y rota, se interrumpe la confianza
                    construida durante años con las comunidades{" "}
                    <strong className="text-[#17212B]">Awajún y Wampis</strong>.
                  </p>
                </div>
              </article>

              {/* FRANJA 02: CORREDOR DE TRANSICIÓN — CEJA DE SELVA */}
              <article className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-5 order-2 lg:order-1">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1F5146] mb-2">
                    02 / Corredor Intermedio • Ceja de Selva y Valles
                  </p>
                  <p className="text-xs font-semibold text-[#52606D] mb-3">
                    Utcubamba • Bongará • Rodríguez de Mendoza
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1B365D] leading-snug mb-4">
                    Presión dual y sobrecarga operativa en distritos dispersos
                  </h3>
                  <p className="text-[#486581] text-sm sm:text-base leading-relaxed mb-4">
                    El corredor intermedio articula las Unidades Territoriales del{" "}
                    <strong className="text-[#17212B]">MIDIS y MIMP</strong> con municipalidades
                    distritales (GDS, DEMUNA, ULE/SISFOH). La presión por metas administrativas y
                    cierres de padrón se suma a traslados constantes entre valles húmedos.
                  </p>
                  <p className="text-[#486581] text-sm sm:text-base leading-relaxed">
                    La inestabilidad contractual y la escasez de incentivos no remunerativos
                    alimentan el desgaste emocional y la intención de buscar otra institución.
                  </p>
                </div>

                <div className="lg:col-span-7 order-1 lg:order-2">
                  <div className="overflow-hidden rounded-2xl shadow-md border border-[#1B365D]/12">
                    <img
                      src="/images/transicion-gocta.jpg"
                      alt="Valle nuboso y ceja de selva en Bongará, región Amazonas, Perú"
                      className="w-full h-[300px] sm:h-[420px] object-cover"
                    />
                  </div>
                </div>
              </article>

              {/* FRANJA 03: ZONA SUR — SIERRA ALTA ANDINA */}
              <article className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7 relative">
                  <div className="overflow-hidden rounded-2xl shadow-md border border-[#1B365D]/12">
                    <img
                      src="/images/sur-chachapoyas-sierra.jpg"
                      alt="Paisaje altoandino de Granada, provincia de Chachapoyas, sur de Amazonas"
                      className="w-full h-[300px] sm:h-[420px] object-cover"
                    />
                  </div>
                  <div className="hidden sm:block absolute -bottom-5 -right-4 w-48 rounded-xl overflow-hidden border-4 border-[#F9F8F4] shadow-lg bg-white">
                    <img
                      src="/images/sur-juntos-campo.jpg"
                      alt="Trabajo de campo de programas sociales en zona altoandina rural del Perú"
                      className="w-full h-28 object-cover"
                    />
                    <p className="text-[11px] font-bold text-[#1B365D] px-2.5 py-1.5">
                      Acompañamiento en Sierra
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9A6B2F] mb-2">
                    03 / Zona Sur • Sierra Alta y Caseríos Andinos
                  </p>
                  <p className="text-xs font-semibold text-[#52606D] mb-3">
                    Chachapoyas y Luya
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1B365D] leading-snug mb-4">
                    Altura, trochas rurales y pérdida de experiencia institucional
                  </h3>
                  <p className="text-[#486581] text-sm sm:text-base leading-relaxed mb-4">
                    En las provincias andinas del sur, el frío, las lluvias estacionales y las
                    largas caminatas hacia caseríos dispersos ponen a prueba la resistencia física y
                    emocional de los equipos técnicos y municipales.
                  </p>
                  <p className="text-[#486581] text-sm sm:text-base leading-relaxed">
                    Cada renuncia provoca la pérdida de <em>know-how</em> acumulado y obliga a las
                    familias a empezar de cero con rostros nuevos cada pocos meses.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 4. QUIÉN INVESTIGA (Retrato limpio + trayectoria CV real)         */}
        {/* ================================================================= */}
        <section id="quien-investiga" className="py-16 sm:py-24 bg-white border-y border-[#1B365D]/12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-5 flex justify-center">
                <img
                  src="/images/luis-polaroid-fucsia.png"
                  alt="Luis Antony Cristyan Nevado Sánchez — Psicólogo e investigador de la tesis UNT"
                  className="w-72 sm:w-80 lg:w-96 h-auto object-contain drop-shadow-[0_14px_26px_rgba(18,36,62,0.18)]"
                />
              </div>

              <div className="lg:col-span-7">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B83B4A] mb-3">
                  Quién está detrás de esta investigación
                </p>

                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1B365D] leading-tight mb-5">
                  Mi nombre es Luis Nevado y también soy servidor público en Amazonas
                </h2>

                <p className="text-[#486581] text-base leading-relaxed mb-4">
                  No te escribe un observador externo desde Lima. Soy{" "}
                  <strong className="text-[#17212B]">
                    Licenciado en Psicología (C.Ps.P. 63144)
                  </strong>{" "}
                  y{" "}
                  <strong className="text-[#17212B]">
                    Maestrando en Gestión Pública en la Universidad Nacional de Trujillo (UNT)
                  </strong>
                  . Actualmente laboro en campo como{" "}
                  <strong className="text-[#17212B]">
                    Analista de Acompañamiento Profesional en el INABIF (MIMP) — Amazonas Norte
                  </strong>
                  , articulando a diario con Juntos, Cuna Más, PAIS, Salud, Educación y gobiernos
                  locales.
                </p>

                <p className="text-[#486581] text-sm sm:text-base leading-relaxed mb-7">
                  Esta investigación busca transformar lo que vivimos en campo en evidencia técnica
                  sólida que respalde futuras estrategias de cuidado al servidor ante{" "}
                  <strong className="text-[#17212B]">SERVIR, MIDIS y MIMP</strong>.
                </p>

                <div className="border-t border-[#1B365D]/15 pt-6 grid sm:grid-cols-2 gap-x-8 gap-y-5 text-sm">
                  <div>
                    <p className="font-bold text-[#1B365D]">Experiencia en programas sociales</p>
                    <p className="text-[#486581] text-xs leading-relaxed mt-1">
                      +7 años de trayectoria. Analista UAE – INABIF (Ley N.° 31405) e impulsor de la
                      plataforma nacional SIGEC-INABIF en 25 regiones.
                    </p>
                  </div>
                  <div>
                    <p className="font-bold text-[#1B365D]">Enfoque intercultural y estadística</p>
                    <p className="text-[#486581] text-xs leading-relaxed mt-1">
                      Capacitado en <strong className="text-[#17212B]">Lengua Awajún</strong>{" "}
                      (Ministerio de Cultura, 2026), Diplomado en Estadística Científica (USAT) y
                      1.° Puesto de promoción UNPRG.
                    </p>
                  </div>
                  <div>
                    <p className="font-bold text-[#1B365D]">Salud mental y articulación</p>
                    <p className="text-[#486581] text-xs leading-relaxed mt-1">
                      Ex Coordinador de Salud Mental Migrante en{" "}
                      <strong className="text-[#17212B]">GIZ Perú</strong>, Facilitador en{" "}
                      <strong className="text-[#17212B]">Enseña Perú</strong> y Capacitador del
                      Programa Nacional Contigo (MIDIS).
                    </p>
                  </div>
                  <div>
                    <p className="font-bold text-[#1B365D]">Perfiles verificables</p>
                    <div className="flex flex-wrap gap-4 mt-1.5 text-xs font-bold">
                      <a
                        href="https://www.linkedin.com/in/luis-antony-nevado-sanchez"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#B83B4A] hover:underline"
                      >
                        LinkedIn ↗
                      </a>
                      <a
                        href="https://www.miceliopsico.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#1B365D] hover:text-[#B83B4A] hover:underline"
                      >
                        miceliopsico.com ↗
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 5. EVIDENCIA VERIFICADA — ALTO CONTRASTE SOBRE #12243E            */}
        {/* ================================================================= */}
        <section id="evidencia" className="py-16 sm:py-24 bg-[#12243E] text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D9E2EC] mb-2.5">
                Contexto científico e institucional verificado
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
                ¿Por qué investigar el Burnout y la rotación hoy en Amazonas?
              </h2>
            </div>

            <div className="divide-y divide-white/15 border-y border-white/15">
              <div className="py-7 grid md:grid-cols-12 gap-4 items-baseline">
                <p className="md:col-span-3 font-serif text-xl sm:text-2xl font-bold text-[#F1EFE9]">
                  OMS • CIE-11
                </p>
                <div className="md:col-span-9">
                  <h3 className="font-bold text-base sm:text-lg text-white mb-1.5">
                    Reconocido oficialmente como fenómeno ocupacional (Código QD85)
                  </h3>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    La Organización Mundial de la Salud define el Burnout como el resultado del
                    estrés laboral crónico no gestionado con éxito, expresado en agotamiento
                    emocional, cinismo/distanciamiento y eficacia profesional reducida.
                  </p>
                </div>
              </div>

              <div className="py-7 grid md:grid-cols-12 gap-4 items-baseline">
                <p className="md:col-span-3 font-serif text-xl sm:text-2xl font-bold text-[#F1EFE9]">
                  +54% LatAm
                </p>
                <div className="md:col-span-9">
                  <h3 className="font-bold text-base sm:text-lg text-white mb-1.5">
                    Agotamiento emocional y su relación directa con la intención de renuncia
                  </h3>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    Sondeos regionales (OIT / bienestar laboral en América Latina) estiman que más
                    de la mitad de los trabajadores experimenta desgaste frecuente. En el sector
                    público, Hur y Abner (2024) confirman correlaciones de{" "}
                    <strong className="text-white">0.40 a 0.60</strong> entre agotamiento emocional
                    e intención de rotación.
                  </p>
                </div>
              </div>

              <div className="py-7 grid md:grid-cols-12 gap-4 items-baseline">
                <p className="md:col-span-3 font-serif text-xl sm:text-2xl font-bold text-[#F1EFE9]">
                  SERVIR 2026
                </p>
                <div className="md:col-span-9">
                  <h3 className="font-bold text-base sm:text-lg text-white mb-1.5">
                    Directiva N.° 002-2026-SERVIR-PE: 14 indicadores obligatorios de RR.HH.
                  </h3>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    SERVIR exige a las entidades públicas monitorear clima laboral, ausentismo,
                    conflictividad y desvinculaciones, posicionando la salud mental como pilar de la
                    Seguridad y Salud en el Trabajo (SST).
                  </p>
                </div>
              </div>

              <div className="py-7 grid md:grid-cols-12 gap-4 items-baseline">
                <p className="md:col-span-3 font-serif text-xl sm:text-2xl font-bold text-[#F1EFE9]">
                  Amazonas
                </p>
                <div className="md:col-span-9">
                  <h3 className="font-bold text-base sm:text-lg text-white mb-1.5">
                    Alertas de la Defensoría del Pueblo (Informe N.° 287 y Módulo Condorcanqui)
                  </h3>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    Las supervisiones defensoriales en Amazonas advierten que las brechas de
                    transporte fluvial, las limitaciones logísticas y la rotación de personal
                    estatal dificultan la continuidad de los servicios con enfoque intercultural.
                  </p>
                </div>
              </div>
            </div>

            {/* BANNER DESTACADO DE CONVERSIÓN EN MITAD DE PÁGINA */}
            <div className="mt-12 bg-[#1F5146] rounded-2xl p-7 sm:p-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-white/15 shadow-xl">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-200 mb-1.5">
                  Tu participación toma solo 4 minutos
                </p>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-white leading-snug">
                  Súmate ahora y ayuda a construir evidencia real para el servidor público en Amazonas
                </h3>
              </div>
              <a
                href={SURVEY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-2 bg-[#B83B4A] hover:bg-[#992E3C] text-white font-bold text-sm sm:text-base px-7 py-4 rounded-xl shadow-lg ring-2 ring-white/25 transition-colors"
              >
                <span>Llenar la encuesta de investigación</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 6. QUÉ PREGUNTA EL ESTUDIO Y PROMESA DE ANONIMATO                 */}
        {/* ================================================================= */}
        <section id="anonimato" className="py-16 sm:py-24 bg-[#F9F8F4]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-6">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1F5146] mb-2.5">
                  Qué evalúa el cuestionario
                </p>
                <h2 className="font-serif text-3xl font-bold text-[#1B365D] mb-5">
                  Tres preguntas clave sobre tu experiencia laboral
                </h2>

                <ol className="space-y-4 text-[#17212B] text-base leading-relaxed mb-8">
                  <li className="flex items-start gap-3">
                    <span className="font-serif font-bold text-[#B83B4A]">01.</span>
                    <span>¿Cómo te sientes frente a las exigencias laborales de tu día a día?</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-serif font-bold text-[#B83B4A]">02.</span>
                    <span>¿Experimentas cansancio físico o emocional sostenido en tu rol?</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-serif font-bold text-[#B83B4A]">03.</span>
                    <span>
                      ¿Cuáles son tus planes o intenciones a futuro en la institución donde laboras?
                    </span>
                  </li>
                </ol>

                <div className="bg-[#F1EFE9] rounded-xl p-6 border border-[#1B365D]/15">
                  <p className="text-sm font-bold text-[#1B365D] mb-2">
                    ¿Quiénes pueden participar?
                  </p>
                  <p className="text-xs sm:text-sm text-[#486581] leading-relaxed">
                    Servidores públicos en Amazonas (cualquier régimen: CAS, D.L. 276, D.L. 728,
                    locación) de <strong className="text-[#17212B]">MIDIS</strong> (Juntos, Cuna
                    Más, PAIS, Pensión 65, Contigo),{" "}
                    <strong className="text-[#17212B]">MIMP</strong> (CEM/Warmi Ñan, INABIF, UPE) y{" "}
                    <strong className="text-[#17212B]">Gobiernos Locales y sectores afines</strong>{" "}
                    (GDS, DEMUNA, ULE/SISFOH, OMAPED, Salud y Educación).
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6 bg-white rounded-2xl p-8 sm:p-10 border border-[#1B365D]/15 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1F5146] mb-2">
                  Ética y rigor científico UNT
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1B365D] mb-5">
                  Nuestra Promesa de Anonimato
                </h3>

                <div className="space-y-4 text-sm text-[#486581] leading-relaxed mb-8">
                  <p>
                    <strong className="text-[#17212B]">Sin datos identificables:</strong> El
                    cuestionario de Google Forms no solicita DNI, nombres ni correos electrónicos.
                  </p>
                  <p>
                    <strong className="text-[#17212B]">Análisis estrictamente agregado:</strong>{" "}
                    Toda la información se procesa de forma estadística en{" "}
                    <strong className="text-[#17212B]">SPSS v.27 / JASP</strong>. Ninguna jefatura
                    ni entidad podrá identificar respuestas individuales.
                  </p>
                  <p>
                    <strong className="text-[#17212B]">Instrumentos validados:</strong>{" "}
                    <em>Maslach Burnout Inventory – General Survey (MBI-GS)</em> y{" "}
                    <em>Escala de Intención de Renuncia de Vaamonde</em>, bajo asesoría académica de
                    la Escuela de Posgrado de la UNT.
                  </p>
                </div>

                <a
                  href={SURVEY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#B83B4A] hover:bg-[#992E3C] text-white font-bold text-base px-6 py-4 rounded-xl shadow-md transition-colors"
                >
                  <span>Llenar la encuesta de investigación (4 min)</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 7. CIERRE HUMANO ("TU PARTICIPACIÓN ES CLAVE") + RESULTADOS       */}
        {/* ================================================================= */}
        <section id="resultados" className="py-16 sm:py-24 bg-[#F1EFE9] border-t border-[#1B365D]/12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-14">
              <div className="lg:col-span-4 flex justify-center">
                <img
                  src="/images/luis-polaroid-ambar.png"
                  alt="Psic. Luis Nevado — Tu participación es clave para Amazonas"
                  className="w-64 sm:w-72 h-auto object-contain drop-shadow-[0_14px_24px_rgba(18,36,62,0.18)]"
                />
              </div>

              <div className="lg:col-span-8">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1F5146] mb-2.5">
                  Cierre de recolección: 9 de diciembre de 2026
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1B365D] leading-tight mb-4">
                  Tu participación es clave para generar conocimiento real sobre el servidor público
                  en Amazonas
                </h2>
                <p className="text-[#486581] text-base sm:text-lg leading-relaxed max-w-2xl mb-6">
                  Si aún no completaste el cuestionario, hazlo en 4 minutos; y si ya participaste,
                  ayúdame reenviándolo a tu equipo o registrándote para recibir el resumen
                  ejecutivo.
                </p>
                <a
                  href={SURVEY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#B83B4A] hover:bg-[#992E3C] text-white font-bold text-sm sm:text-base px-7 py-3.5 rounded-xl shadow-md transition-colors"
                >
                  <span>Llenar la encuesta de investigación (4 min)</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <ResultsForm />
          </div>
        </section>
      </main>

      {/* ================================================================= */}
      {/* 8. FOOTER ACADÉMICO UNT — ALTO CONTRASTE SOBRE #12243E            */}
      {/* ================================================================= */}
      <footer className="bg-[#12243E] text-slate-200 pb-24 lg:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-3 gap-8 pb-8 border-b border-white/15 text-xs leading-relaxed">
            <div>
              <p className="font-serif text-sm font-bold text-white mb-2">
                Universidad Nacional de Trujillo (UNT)
              </p>
              <p className="text-slate-300">
                Escuela de Posgrado — Unidad de Posgrado en Ciencias Económicas. Maestría en
                Ciencias Económicas con Mención en Gestión Pública y Desarrollo Local.
              </p>
            </div>

            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-200 mb-2">
                Equipo de Investigación
              </p>
              <p>
                <strong className="text-white">Investigador:</strong> Lic. Luis Antony Cristyan
                Nevado Sánchez (C.Ps.P. 63144)
              </p>
              <p className="mt-1">
                <strong className="text-white">Asesor:</strong> Mg. Cruzado Paredes Carlos Enrique{" "}
                <a
                  href="https://orcid.org/0000-0001-9156-3201"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white underline underline-offset-2 hover:text-slate-200"
                >
                  (ORCID: 0000-0001-9156-3201)
                </a>
              </p>
              <p className="mt-1">
                <strong className="text-white">Contacto:</strong>{" "}
                <a
                  href="mailto:cristyans1702@gmail.com"
                  className="text-white underline underline-offset-2 hover:text-slate-200"
                >
                  cristyans1702@gmail.com
                </a>
              </p>
            </div>

            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-200 mb-2">
                Acceso Directo
              </p>
              <p className="text-slate-300 mb-3">
                Línea: Gestión Pública y Talento Humano • ODS 3 (Salud y Bienestar) y ODS 8
                (Trabajo Decente).
              </p>
              <a
                href={SURVEY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-white underline underline-offset-4 hover:text-slate-200"
              >
                Llenar la encuesta de investigación (4 min) ↗
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row justify-between gap-4 text-[11px] text-slate-300">
            <p>© 2026 Luis Antony Nevado Sánchez — Investigación de Posgrado UNT, Región Amazonas.</p>
            <p>
              Fotografía territorial vía Wikimedia Commons (CC BY 2.0 / CC BY-SA 4.0: Río Marañón,
              Imaza, Gocta, Granada-Chachapoyas, Programa Juntos y comunidades Awajún/Wampis).
              Retratos propios del investigador.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
