import { CV_URL, TEXTOS, type Lang } from '@/lib/data'
import HeroVisual from './HeroVisual'

type Letra = { c: string; i: number }

/** líneas → palabras → letras con un índice global para escalonar la entrada */
function partir(lineas: string[]): Letra[][][] {
  let i = 0
  return lineas.map(linea => linea.split(' ').map(palabra => [...palabra].map(c => ({ c, i: i++ }))))
}

/** Título partido en letras (entrada letra por letra); los lectores de pantalla leen el texto entero. */
function Titulo({ lineas }: { lineas: string[] }) {
  return (
    <h1 className="hero-titulo">
      <span className="sr-only">{lineas.join(' ')}</span>
      <span aria-hidden>
        {partir(lineas).map((palabras, l) => (
          <span key={l} className="linea">
            {palabras.map((letras, w) => (
              <span key={w}>
                {w > 0 && ' '}
                <span className="palabra">
                  {letras.map(({ c, i }) => (
                    <span key={i} className="letra" style={{ ['--i' as string]: i }}>{c}</span>
                  ))}
                </span>
              </span>
            ))}
          </span>
        ))}
      </span>
    </h1>
  )
}

export default function Hero({ lang }: { lang: Lang }) {
  const t = TEXTOS[lang]
  return (
    <section id="inicio" className="hero">
      <div className="hero-3d" aria-hidden>
        <HeroVisual />
      </div>
      <div className="hero-copy">
        <Titulo lineas={t.hero.titulo} />
        <p className="hero-sub">{t.hero.sub}</p>
        <div className="cta">
          <a href="#proyectos" className="btn">{t.hero.verProyectos}</a>
          <a href={CV_URL} download className="btn btn-ghost">{t.nav.cv}</a>
        </div>
      </div>
    </section>
  )
}
