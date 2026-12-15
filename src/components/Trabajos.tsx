import { PROYECTOS, TEXTOS, type Lang } from '@/lib/data'
import { Flecha } from './Iconos'
import Lineas from './Lineas'

const dos = (n: number) => String(n).padStart(2, '0')

/**
 * Trabajos como casos: uno por pantalla, con la captura como protagonista.
 * A la izquierda, un índice pegado que marca el caso que estás viendo (Efectos lo actualiza con el scroll).
 */
export default function Trabajos({ lang }: { lang: Lang }) {
  const t = TEXTOS[lang]
  return (
    <section id="trabajos" className="trabajos">
      <div className="wrap">
        <header className="sec-head">
          <p className="label"><span>01</span>{t.trabajos.label}</p>
          <Lineas como="h2" texto={t.trabajos.titulo} />
          <p className="sec-sub">{t.trabajos.sub}</p>
        </header>

        <div className="casos">
          <nav className="indice" aria-label={t.trabajos.label}>
            <ol>
              {PROYECTOS.map((p, i) => (
                <li key={p.id}>
                  <a href={`#${p.id}`} data-indice={p.id}>
                    <span className="indice-n">{dos(i + 1)}</span>
                    <span className="indice-nombre">{p.nombre}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="casos-lista">
            {PROYECTOS.map((p, i) => {
              const tx = p[lang]
              const host = new URL(p.url).host.replace(/^www\./, '')
              return (
                <article key={p.id} id={p.id} className="caso" aria-labelledby={`${p.id}-t`}>
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="caso-captura" data-cursor={t.trabajos.cursor} tabIndex={-1} aria-hidden>
                    <span className="marco-barra">
                      <span>{host}</span>
                      <Flecha dir="afuera" />
                    </span>
                    <span className="marco-img">
                      <img src={p.captura} alt="" loading="lazy" decoding="async" width={1440} height={900} />
                    </span>
                  </a>

                  <div className="caso-txt">
                    <p className="caso-meta">
                      <span>{dos(i + 1)} / {dos(PROYECTOS.length)}</span>
                      <span>{tx.tipo}</span>
                      <span>{p.anio}</span>
                    </p>
                    <h3 id={`${p.id}-t`} className="caso-nombre">{p.nombre}</h3>
                    <p className="caso-resumen">{tx.resumen}</p>
                    <div className="caso-detalle caso-hizo">
                      <h4 className="label">{t.trabajos.hizo}</h4>
                      <ul className="caso-puntos">
                        {tx.puntos.map(x => <li key={x}>{x}</li>)}
                      </ul>
                    </div>
                    <div className="caso-detalle caso-con">
                      <h4 className="label">{t.trabajos.con}</h4>
                      <p className="caso-stack">{p.stack.join(' · ')}</p>
                      <a href={p.url} target="_blank" rel="noopener noreferrer" className="link link-fijo caso-link">
                        {t.trabajos.verSitio}
                        <span className="sr-only">: {p.nombre} ({host})</span>
                        <Flecha dir="afuera" />
                      </a>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
