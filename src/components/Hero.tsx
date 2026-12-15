import { CONTACTO, CV_URL, PERFIL, TEXTOS, type Lang } from '@/lib/data'
import HoraSalta from './HoraSalta'
import { Flecha } from './Iconos'
import Lineas from './Lineas'

/**
 * Hero editorial: nombre enorme en dos líneas que suben con máscara, el rol en peso fino,
 * la foto a la derecha (se revela a color donde pasa el cursor) y una franja de datos al pie.
 */
export default function Hero({ lang }: { lang: Lang }) {
  const t = TEXTOS[lang]
  const [nombre, apellido] = PERFIL.nombre.split(' ')
  return (
    <section id="inicio" className="hero">
      <div className="wrap hero-grid">
        <h1 className="hero-nombre">
          <Lineas como="span" texto={nombre} alCargar />
          <Lineas como="span" texto={apellido} alCargar demora={90} />
        </h1>

        <div className="hero-foto" data-revelar>
          <img className="hero-foto-gris" src="/thiago.jpeg" alt={t.hero.foto} width={254} height={254} fetchPriority="high" />
          <img className="hero-foto-color" src="/thiago.jpeg" alt="" width={254} height={254} aria-hidden />
        </div>

        <Lineas como="p" className="hero-rol" texto={t.hero.rol} alCargar demora={220} />

        <div className="hero-pie">
          <p className="hero-intro">{t.hero.intro}</p>
          <div className="acciones">
            <a href="#proyectos" className="btn">
              {t.hero.verProyectos}
              <Flecha dir="abajo" />
            </a>
            <a href={CV_URL} download className="link">
              {t.nav.cv}
              <Flecha dir="abajo" />
            </a>
          </div>
        </div>

        <dl className="hero-datos">
          <div>
            <dt>{t.hero.base}</dt>
            <dd>{PERFIL.ciudad}</dd>
          </div>
          <div>
            <dt>{t.hero.hora}</dt>
            <dd><HoraSalta /></dd>
          </div>
          <div>
            <dt>{t.hero.estudio}</dt>
            <dd>{PERFIL.marca}</dd>
          </div>
          <div>
            <dt>{t.hero.redes}</dt>
            <dd className="hero-redes">
              <a className="link" href={CONTACTO.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a className="link" href={CONTACTO.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
