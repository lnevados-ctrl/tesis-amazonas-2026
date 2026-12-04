"use client";

import { useState } from "react";

const SURVEY_URL = "https://forms.gle/oFdZxBpd3e3ECMDMA";
const DEST_EMAIL = "cristyans1702@gmail.com";

export function ResultsForm() {
  const [email, setEmail] = useState("");
  const [zona, setZona] = useState("Zona Norte — Selva Baja (Condorcanqui / Bagua)");
  const [entidad, setEntidad] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [copied, setCopied] = useState(false);

  const whatsappText = encodeURIComponent(
    `Estimado equipo, les comparto esta encuesta anónima de 4 minutos que realiza nuestro colega Psic. Luis Nevado (INABIF Amazonas Norte / Maestría en Gestión Pública UNT) sobre bienestar laboral (Burnout) e intención de rotación en servidores públicos de Programas Sociales en Amazonas.\n\nNecesitamos superar las 200 respuestas antes del 9 de diciembre para llevar evidencia técnica ante SERVIR, MIDIS y MIMP:\n\n${SURVEY_URL}\n\nEs 100% anónima (no solicita DNI ni nombres). Muchas gracias por sumarse.`
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");

    try {
      // 1. Envío directo al correo cristyans1702@gmail.com vía FormSubmit (funciona en local y en Vercel)
      const mailRes = await fetch(`https://formsubmit.co/ajax/${DEST_EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: "Solicitud de Informe Ejecutivo — Tesis UNT Amazonas 2026",
          _template: "table",
          _captcha: "false",
          correo_participante: email,
          programa_o_entidad: entidad || "No especificado",
          zona_amazonas: zona,
        }),
      });

      // 2. Respaldo local en paralelo (no bloquea si estamos en Vercel serverless)
      fetch("/api/resultados", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, zona, entidad }),
      }).catch(() => {});

      if (!mailRes.ok) {
        throw new Error("FormSubmit error");
      }

      setStatus("success");
      setFeedback(
        `¡Solicitud enviada a ${DEST_EMAIL}! Al concluir el análisis estadístico recibirás el Informe Ejecutivo de Resultados.`
      );
      setEmail("");
      setEntidad("");
    } catch {
      setStatus("error");
      setFeedback(
        `No se pudo enviar automáticamente. Por favor haz clic en el enlace directo para escribir a ${DEST_EMAIL}.`
      );
    }
  };

  const handleCopy = async () => {
    try {
      const shareUrl = typeof window !== "undefined" ? window.location.href : SURVEY_URL;
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="grid lg:grid-cols-12 gap-8 items-stretch">
      {/* Columna izquierda: Compartir por WhatsApp — alto contraste */}
      <div className="lg:col-span-5 bg-[#12243E] text-white rounded-2xl p-8 sm:p-10 shadow-lg flex flex-col justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#D9E2EC] mb-3">
            Efecto multiplicador • Meta 9 de diciembre
          </p>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-snug mb-4">
            Comparte este estudio con tu Unidad Territorial
          </h3>
          <p className="text-slate-200 text-sm sm:text-base leading-relaxed mb-6">
            Si trabajas con gestores locales, especialistas o equipos de{" "}
            <strong className="text-white">
              Juntos, Cuna Más, PAIS, CEM, INABIF, Pensión 65, DEMUNA o Desarrollo Social
            </strong>{" "}
            en Amazonas, reenviar este enlace al grupo de tu unidad nos acerca a las{" "}
            <strong className="text-white">200+ respuestas</strong> con representatividad regional.
          </p>
        </div>

        <div className="space-y-3 pt-6 border-t border-white/20">
          <a
            href={`https://wa.me/?text=${whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 bg-[#1F5146] hover:bg-[#173F36] text-white font-bold text-sm sm:text-base px-5 py-3.5 rounded-xl border border-white/20 shadow transition-colors"
          >
            Compartir por WhatsApp con mi equipo →
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="w-full inline-flex items-center justify-center bg-white/10 hover:bg-white/20 text-white font-semibold text-sm px-5 py-3 rounded-xl border border-white/25 transition-colors"
          >
            {copied ? "✓ Enlace copiado al portapapeles" : "Copiar enlace de esta página"}
          </button>
        </div>
      </div>

      {/* Columna derecha: Suscripción independiente enviada directo a cristyans1702@gmail.com */}
      <div className="lg:col-span-7 bg-white rounded-2xl p-8 sm:p-10 border border-[#1B365D]/15 shadow-sm flex flex-col justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#1F5146] mb-3">
            Devolución de evidencia (opcional)
          </p>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1B365D] leading-snug mb-3">
            Recibe el Informe Ejecutivo de Resultados
          </h3>
          <p className="text-[#486581] text-sm sm:text-base leading-relaxed mb-5">
            Al concluir el análisis en SPSS / JASP compartiremos un resumen ejecutivo con hallazgos
            agregados y recomendaciones para nuestras Unidades Territoriales.{" "}
            <strong className="text-[#17212B]">
              Este registro se envía directamente al correo del investigador (cristyans1702@gmail.com)
              y es 100% independiente de la encuesta anónima.
            </strong>
          </p>
        </div>

        {status === "success" ? (
          <div className="bg-[#E7EFEA] border border-[#1F5146]/40 rounded-xl p-5 text-[#1F5146]">
            <p className="font-bold text-sm mb-1">✓ Solicitud registrada con éxito</p>
            <p className="text-xs leading-relaxed">{feedback}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="email-resultados"
                  className="block text-xs font-bold text-[#1B365D] mb-1.5"
                >
                  Correo electrónico *
                </label>
                <input
                  id="email-resultados"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nombre@correo.com"
                  className="w-full rounded-xl border border-[#1B365D]/25 bg-[#F9F8F4] px-4 py-3 text-sm text-[#17212B] focus:outline-none focus:ring-2 focus:ring-[#1F5146]"
                />
              </div>

              <div>
                <label
                  htmlFor="entidad-resultados"
                  className="block text-xs font-bold text-[#1B365D] mb-1.5"
                >
                  Programa o entidad (opcional)
                </label>
                <input
                  id="entidad-resultados"
                  type="text"
                  value={entidad}
                  onChange={(e) => setEntidad(e.target.value)}
                  placeholder="Ej. Juntos, CEM, INABIF, GDS..."
                  className="w-full rounded-xl border border-[#1B365D]/25 bg-[#F9F8F4] px-4 py-3 text-sm text-[#17212B] focus:outline-none focus:ring-2 focus:ring-[#1F5146]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="zona-resultados"
                className="block text-xs font-bold text-[#1B365D] mb-1.5"
              >
                Zona territorial (opcional)
              </label>
              <select
                id="zona-resultados"
                value={zona}
                onChange={(e) => setZona(e.target.value)}
                className="w-full rounded-xl border border-[#1B365D]/25 bg-[#F9F8F4] px-4 py-3 text-sm text-[#17212B] focus:outline-none focus:ring-2 focus:ring-[#1F5146]"
              >
                <option>Zona Norte — Selva Baja (Condorcanqui / Bagua)</option>
                <option>Ceja de Selva (Utcubamba / Bongará / R. de Mendoza)</option>
                <option>Zona Sur — Sierra Alta (Chachapoyas / Luya)</option>
                <option>Otra región / Ámbito nacional</option>
              </select>
            </div>

            {status === "error" && (
              <p className="text-xs text-[#B83B4A] font-semibold">{feedback}</p>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
              <button
                type="submit"
                disabled={status === "loading"}
                className="bg-[#1B365D] hover:bg-[#12243E] disabled:opacity-60 text-white font-bold text-sm px-7 py-3.5 rounded-xl shadow transition-colors"
              >
                {status === "loading" ? "Enviando a Luis Nevado..." : "Enviar solicitud de resultados →"}
              </button>

              <a
                href={`mailto:${DEST_EMAIL}?subject=Solicitud%20de%20Informe%20Ejecutivo%20-%20Tesis%20UNT%20Amazonas%202026`}
                className="text-xs font-semibold text-[#334E68] hover:text-[#B83B4A] underline underline-offset-4"
              >
                O escribir directo a {DEST_EMAIL}
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
