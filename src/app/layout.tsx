import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const grotesk = Space_Grotesk({ variable: "--font-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://portafolio-thiago-vazquez.vercel.app"),
  title: "Thiago Vazquez · Desarrollador web full stack",
  description:
    "Portafolio de Thiago Vazquez — TM Soluciones Digitales. Sitios, tiendas, turneros y sistemas a medida con Next.js, React y Supabase. Salta, Argentina.",
  openGraph: {
    title: "Thiago Vazquez · Desarrollador web full stack",
    description: "Sitios y sistemas que reservan, cobran y se administran solos.",
    locale: "es_AR",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={grotesk.variable}>
      <body>{children}</body>
    </html>
  );
}
