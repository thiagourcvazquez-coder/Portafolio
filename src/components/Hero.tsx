import type { CSSProperties } from 'react'
import { CONTACTO, CV_URL, PERFIL, TEXTOS, type Lang } from '@/lib/data'
import HoraSalta from './HoraSalta'
import { Flecha } from './Iconos'

/** Cada letra en su máscara, con su índice para escalonar la entrada. */
function Letras({ texto, desde = 0 }: { texto: string; desde?: number }) {
  return [...texto].map((l, i) => (
    <span key={i} className="letra" style={{ '--i': desde + i } as CSSProperties}>
      <span>{l}</span>
    </span>
  ))
}

/**
 * El nombre ocupa el ancho de la pantalla en dos renglones escalonados, con la foto metida en el
 * primero. Al bajar, los renglones se separan hacia los costados y la foto gira (scroll-driven, solo CSS).
 * Debajo, la presentación: saludo, frase, intro y datos en vivo. En celular la foto pasa arriba del nombre.
 */
export default function Hero({ lang }: { lang: Lang }) {
  const t = TEXTOS[lang]
  const [nombre, apellido] = PERFIL.nombre.split(' ')
  return (
    <section id="inicio" className="hero wrap">
      <h1 className="nombre" aria-label={PERFIL.nombre}>
        <span className="renglon r1" aria-hidden>
          <Letras texto={nombre} />
        </span>
        <span className="foto" aria-hidden>
          <span className="foto-in">
            <img src="/thiago.jpeg" alt="" width={254} height={254} fetchPriority="high" />
          </span>
        </span>
        <span className="renglon r2" aria-hidden>
          <Letras texto={apellido} desde={nombre.length} />
        </span>
      </h1>

      <div className="presenta">
        <div className="presenta-izq">
          <dl className="datos">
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
              <dd className="datos-redes">
                <a className="link link-fijo" href={CONTACTO.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a className="link link-fijo" href={CONTACTO.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="presenta-der">
          <p className="hola">{t.hero.hola}</p>
          <p className="lema">{t.hero.titulo}</p>
          <p className="intro">{t.hero.intro}</p>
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
      </div>
    </section>
  )
}
