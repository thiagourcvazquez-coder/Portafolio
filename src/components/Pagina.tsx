import type { Lang } from '@/lib/data'
import Nav from './Nav'
import Hero from './Hero'
import Proyectos from './Proyectos'
import Sobre from './Sobre'
import Servicios from './Servicios'
import Contacto from './Contacto'
import Footer from './Footer'
import Efectos from './Efectos'
import HeroVisual from './HeroVisual'
import Manifiesto from './Manifiesto'

export default function Pagina({ lang }: { lang: Lang }) {
  return (
    <>
      <Nav lang={lang} />
      <main>
        {/* hero + manifiesto comparten un canvas sticky: la escena 3D se transforma con el scroll */}
        <div className="escena">
          <div className="escena-3d" aria-hidden>
            <div className="escena-sticky">
              <HeroVisual />
            </div>
          </div>
          <Hero lang={lang} />
          <Manifiesto lang={lang} />
        </div>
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
