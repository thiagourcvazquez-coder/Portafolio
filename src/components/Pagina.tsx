import type { Lang } from '@/lib/data'
import Nav from './Nav'
import Hero from './Hero'
import Proyectos from './Proyectos'
import Sobre from './Sobre'
import Servicios from './Servicios'
import Contacto from './Contacto'
import Footer from './Footer'
import Efectos from './Efectos'

export default function Pagina({ lang }: { lang: Lang }) {
  return (
    <>
      <Nav lang={lang} />
      <main>
        <Hero lang={lang} />
        <Proyectos lang={lang} />
        <Sobre lang={lang} />
        <Servicios lang={lang} />
        <Contacto lang={lang} />
      </main>
      <Footer />
      <Efectos />
    </>
  )
}
