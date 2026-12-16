import type { Metadata } from "next";
import { montserrat } from "@/lib/fuente";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://portafolio-thiago-vazquez.vercel.app"),
  title: "Thiago Vazquez · I design and build websites that work for your business",
  description:
    "I'm Thiago Vazquez, a full stack developer in Salta, Argentina. I design and build websites, booking systems with online payments and admin panels for businesses, with Next.js and Supabase.",
  alternates: { canonical: "/en", languages: { "es-AR": "/", en: "/en" } },
  openGraph: {
    title: "Thiago Vazquez · I design and build websites that work for your business",
    description: "I design and build websites that work for your business. Made in Salta.",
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
