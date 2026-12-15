import type { Metadata } from "next";
import { montserrat } from "@/lib/fuente";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://portafolio-thiago-vazquez.vercel.app"),
  title: "Thiago Vazquez · Sites that book, charge and follow up on their own",
  description:
    "I'm Thiago, a full stack developer in Salta, Argentina. I build websites, booking systems with deposits and admin panels for real businesses with Next.js and Supabase.",
  alternates: { canonical: "/en", languages: { "es-AR": "/", en: "/en" } },
  openGraph: {
    title: "Thiago Vazquez · Sites that book, charge and follow up on their own",
    description: "Sites that take bookings, collect the deposit and send the emails on their own. Made in Salta.",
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
