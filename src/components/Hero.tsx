import { CONTACTO, CV_URL, PERFIL, PROYECTOS, TEXTOS, type Lang } from '@/lib/data'
import HoraSalta from './HoraSalta'
import HeroVisual from './HeroVisual'
import { Flecha } from './Iconos'

/**
 * Hero en dos columnas que no se pisan: a la izquierda la foto y la presentación, a la derecha la escena 3D
 * (notebook y celular con los sitios en pantalla). En celular el texto va primero y la escena abajo.
 */
export default function Hero({ lang }: { lang: Lang }) {
  const t = TEXTOS[lang]
  return (
    <section id="inicio" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-txt" data-enter>
          <div className="quien">
            <img className="foto" src="/thiago.jpeg" alt={t.hero.foto} width={254} height={254} fetchPriority="high" />
            <div>
              <p className="hola">{t.hero.hola}</p>
              <p className="quien-sub">{PERFIL.marca} · {PERFIL.ciudad}</p>
            </div>
          </div>

          <h1 className="lema">{t.hero.titulo}</h1>
          <p className="intro">{t.hero.intro}</p>

          <div className="acciones">
            <a href="#trabajos" className="btn">
              {t.hero.verTrabajos}
              <Flecha dir="abajo" />
            </a>
            <a href={CV_URL} download className="link">
              {t.nav.cv}
              <Flecha dir="abajo" />
            </a>
          </div>

          <dl className="datos">
            <div>
              <dt>{t.hero.hora}</dt>
              <dd><HoraSalta /></dd>
            </div>
            <div>
              <dt>{t.hero.redes}</dt>
              <dd className="datos-redes">
                <a className="link" href={CONTACTO.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a className="link" href={CONTACTO.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
              </dd>
            </div>
          </dl>
        </div>

        <HeroVisual capturas={PROYECTOS.map(p => p.captura)} mobiles={PROYECTOS.map(p => p.capturaMobile)} etiqueta={t.hero.escena} siguiente={t.trabajos.siguiente} />
      </div>
    </section>
  )
}
