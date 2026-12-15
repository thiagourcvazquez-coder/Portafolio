import type { Metadata } from "next";
import { montserrat } from "@/lib/fuente";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://portafolio-thiago-vazquez.vercel.app"),
  title: "Thiago Vazquez · Full stack web developer",
  description:
    "Portfolio of Thiago Vazquez — TM Soluciones Digitales. Websites, online stores, booking systems and custom software with Next.js, React and Supabase. Salta, Argentina.",
  alternates: { canonical: "/en", languages: { "es-AR": "/", en: "/en" } },
  openGraph: {
    title: "Thiago Vazquez · Full stack web developer",
    description: "Sites and systems that take bookings, collect payments and run themselves.",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body>{children}</body>
    </html>
  );
}
