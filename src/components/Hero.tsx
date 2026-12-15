import { CONTACTO, CV_URL, PERFIL, TEXTOS, type Lang } from '@/lib/data'
import HoraSalta from './HoraSalta'
import { Flecha } from './Iconos'
import Lineas from './Lineas'

/**
 * Hero partido a pantalla completa: a la izquierda el saludo y la frase grande sobre carbón;
 * a la derecha un panel rojo poncho, a sangre hasta el borde, con la foto y los datos en vivo.
 * En celular el panel pasa arriba como franja con la foto, y los datos bajan al final.
 */
export default function Hero({ lang }: { lang: Lang }) {
  const t = TEXTOS[lang]
  return (
    <section id="inicio" className="hero">
      <div className="hero-fondo" aria-hidden />

      <div className="hero-txt">
        <p className="hero-hola">{t.hero.hola}</p>
        <Lineas como="h1" className="hero-titulo" texto={t.hero.titulo} alCargar demora={120} />
        <p className="hero-intro">{t.hero.intro}</p>
        <div className="acciones">
          <a href="#trabajos" className="btn">
            {t.hero.verTrabajos}
            <Flecha dir="abajo" />
          </a>
          <a href={CV_URL} download className="link link-fijo">
            {t.nav.cv}
            <Flecha dir="abajo" />
          </a>
        </div>
      </div>

      <div className="hero-foto">
        <img src="/thiago.jpeg" alt={t.hero.foto} width={254} height={254} fetchPriority="high" />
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
            <a className="link link-fijo" href={CONTACTO.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="link link-fijo" href={CONTACTO.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          </dd>
        </div>
      </dl>
    </section>
  )
}
