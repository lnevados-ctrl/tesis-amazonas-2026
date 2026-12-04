import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title:
    "Estudio Amazonas 2026 | Burnout e Intención de Rotación en Servidores Públicos (UNT)",
  description:
    "Investigación de Maestría en Gestión Pública (Universidad Nacional de Trujillo) liderada por el Psic. Luis Nevado sobre Burnout e intención de rotación en servidores públicos de Programas Sociales (MIDIS, MIMP) y gobiernos locales en Amazonas. Encuesta 100% anónima (4 min).",
  icons: {
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title:
      "Tu voz cuenta para cuidar a quienes cuidan a Amazonas — Estudio UNT 2026",
    description:
      "Encuesta científica 100% anónima (4 min) para servidores públicos de Programas Sociales (MIDIS, MIMP) y gobiernos locales en Amazonas. Respaldo académico UNT.",
    url: "/",
    siteName: "Estudio Amazonas 2026 — UNT",
    type: "website",
    locale: "es_PE",
    images: [
      {
        url: "/images/og-preview.jpg",
        width: 1200,
        height: 630,
        alt: "Tu voz cuenta para cuidar a quienes cuidan a Amazonas — Estudio UNT 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tu voz cuenta para cuidar a quienes cuidan a Amazonas — Estudio UNT 2026",
    description:
      "Encuesta 100% anónima (4 min) para servidores públicos de Programas Sociales en Amazonas.",
    images: ["/images/og-preview.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Merriweather:wght@400;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-[#F9F8F4] text-[#17212B]">
        {children}
      </body>
    </html>
  );
}
