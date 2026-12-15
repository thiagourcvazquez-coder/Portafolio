import type { Metadata } from "next";
import { montserrat } from "@/lib/fuente";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://portafolio-thiago-vazquez.vercel.app"),
  title: "Thiago Vazquez · Sitios que toman turnos, cobran y avisan solos",
  description:
    "Soy Thiago, dev full stack en Salta. Hago sitios, turneros con seña y paneles para negocios reales con Next.js y Supabase. Mirá los cuatro que ya están andando.",
  alternates: { canonical: "/", languages: { "es-AR": "/", en: "/en" } },
  openGraph: {
    title: "Thiago Vazquez · Sitios que toman turnos, cobran y avisan solos",
    description: "Sitios que toman turnos, cobran la seña y avisan solos. Hechos en Salta.",
    locale: "es_AR",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={montserrat.variable}>
      <body>{children}</body>
    </html>
  );
}
