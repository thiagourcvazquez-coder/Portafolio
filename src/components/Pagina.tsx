import { TEXTOS, type Lang } from '@/lib/data'
import Nav from './Nav'
import Hero from './Hero'
import Trabajos from './Trabajos'
import Sobre from './Sobre'
import Servicios from './Servicios'
import Contacto, { Pie } from './Contacto'
import Efectos from './Efectos'

export default function Pagina({ lang }: { lang: Lang }) {
  return (
    <>
      <a href="#trabajos" className="saltar">{lang === 'es' ? 'Saltar a los trabajos' : 'Skip to the work'}</a>
      <Nav lang={lang} />
      <main>
        <Hero lang={lang} />
        <Trabajos lang={lang} />
        <Sobre lang={lang} />
        <Servicios lang={lang} />
        <Contacto lang={lang} />
      </main>
      <Pie lang={lang} />
      <div className="cursor" aria-hidden>
        <span className="cursor-txt">{TEXTOS[lang].trabajos.arrastrar}</span>
      </div>
      <Efectos />
    </>
  )
}
