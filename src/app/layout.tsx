import type { Metadata } from 'next'
import { IBM_Plex_Sans, IBM_Plex_Mono, Caveat } from 'next/font/google'
import './globals.css'

const sans = IBM_Plex_Sans({ variable: '--font-sans', weight: ['400', '500', '600'], subsets: ['latin'] })
const mono = IBM_Plex_Mono({ variable: '--font-mono', weight: ['400', '500'], subsets: ['latin'] })
const mano = Caveat({ variable: '--font-mano', weight: '600', subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://portafolio-thiago-vazquez.vercel.app'),
  title: 'Thiago Vázquez · Programador en Salta',
  description:
    'Soy Thiago, desarrollador full stack de Salta. Hago sitios, turneros y sistemas a medida para negocios. Antes estuve en Campy.',
  openGraph: {
    title: 'Thiago Vázquez · Programador en Salta',
    description: 'Sitios y sistemas a medida para negocios de Salta y de todo el país.',
    locale: 'es_AR',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${sans.variable} ${mono.variable} ${mano.variable}`}>
      <body>{children}</body>
    </html>
  )
}
