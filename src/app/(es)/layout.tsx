import type { Metadata } from "next";
import { montserrat } from "@/lib/fuente";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://portafolio-thiago-vazquez.vercel.app"),
  title: "Thiago Vazquez · Desarrollador web full stack",
  description:
    "Portafolio de Thiago Vazquez — TM Soluciones Digitales. Sitios, tiendas, turneros y sistemas a medida con Next.js, React y Supabase. Salta, Argentina.",
  alternates: { canonical: "/", languages: { "es-AR": "/", en: "/en" } },
  openGraph: {
    title: "Thiago Vazquez · Desarrollador web full stack",
    description: "Sitios y sistemas que reservan, cobran y se administran solos.",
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
