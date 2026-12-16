import type { Metadata } from "next";
import { montserrat } from "@/lib/fuente";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://portafolio-thiago-vazquez.vercel.app"),
  title: "Thiago Vazquez · Diseño y programo webs que trabajan por tu negocio",
  description:
    "Soy Thiago Vazquez, desarrollador full stack en Salta. Diseño y desarrollo sitios web, sistemas de reservas con pago online y paneles de administración para negocios, con Next.js y Supabase.",
  alternates: { canonical: "/", languages: { "es-AR": "/", en: "/en" } },
  openGraph: {
    title: "Thiago Vazquez · Diseño y programo webs que trabajan por tu negocio",
    description: "Diseño y programo webs que trabajan por tu negocio. Hechas en Salta.",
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
