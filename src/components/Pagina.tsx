import type { Lang } from '@/lib/data'
import Nav from './Nav'
import Hero from './Hero'
import Trabajos from './Trabajos'
import Sobre from './Sobre'
import Servicios from './Servicios'
import Contacto from './Contacto'
import Efectos from './Efectos'

/**
 * La página es una hoja de papel (main) apoyada sobre el cierre naranja: al llegar al final,
 * la hoja sigue subiendo y deja ver el contacto que estaba debajo (ver .cierre en globals).
 */
export default function Pagina({ lang }: { lang: Lang }) {
  return (
    <>
      <a href="#trabajos" className="saltar">{lang === 'es' ? 'Saltar a los trabajos' : 'Skip to the work'}</a>
      <Nav lang={lang} />
      <main className="hoja">
        <Hero lang={lang} />
        <Trabajos lang={lang} />
        <Sobre lang={lang} />
        <Servicios lang={lang} />
      </main>
      <Contacto lang={lang} />
      <div className="cursor" aria-hidden />
      <Efectos />
    </>
  )
}
