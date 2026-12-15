import { PROYECTOS, TEXTOS, type Lang } from '@/lib/data'
import { Flecha } from './Iconos'

const dos = (n: number) => String(n).padStart(2, '0')

/**
 * Trabajos como índice: un renglón grande por sitio. Con puntero fino, pasar por un renglón cerrado
 * muestra la captura flotando junto al cursor (.vista, la mueve Efectos). Tocarlo despliega el caso.
 * Es un <details> nativo con name compartido: funciona sin JS, con teclado y abre uno por vez.
 */
export default function Trabajos({ lang }: { lang: Lang }) {
  const t = TEXTOS[lang]
  return (
    <section id="trabajos" className="trabajos">
      <div className="wrap">
        <header className="cabeza">
          <p className="rotulo"><span>(01)</span>{t.trabajos.label}</p>
          <h2 className="titulo-sec sube">{t.trabajos.titulo}</h2>
          <p className="cabeza-sub sube">{t.trabajos.sub}</p>
        </header>

        <div className="indice">
          {PROYECTOS.map((p, i) => {
            const tx = p[lang]
            const host = new URL(p.url).host.replace(/^www\./, '')
            return (
              <details key={p.id} id={p.id} className="caso" name="casos" open={i === 0}>
                <summary className="fila" data-vista={i}>
                  <span className="fila-n">{dos(i + 1)}</span>
                  <span className="fila-nombre">{p.nombre}</span>
                  <span className="fila-tipo">{tx.tipo}</span>
                  <span className="fila-anio">{p.anio}</span>
                  <span className="fila-mas" aria-hidden />
                  <span className="sr-only">{t.trabajos.abrir}</span>
                </summary>

                <div className="caso-cuerpo">
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="caso-captura" tabIndex={-1} aria-hidden>
                    <img src={p.captura} alt="" loading="lazy" decoding="async" width={1440} height={900} />
                    <span className="caso-host">
                      {host}
                      <Flecha dir="afuera" />
                    </span>
                  </a>

                  <div className="caso-txt">
                    <p className="caso-resumen">{tx.resumen}</p>
                    <div>
                      <h3 className="rotulo">{t.trabajos.hizo}</h3>
                      <ul className="caso-puntos">
                        {tx.puntos.map(x => <li key={x}>{x}</li>)}
                      </ul>
                    </div>
                    <div>
                      <h3 className="rotulo">{t.trabajos.con}</h3>
                      <p className="caso-stack">{p.stack.join(' / ')}</p>
                    </div>
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn caso-link">
                      {t.trabajos.verSitio}
                      <span className="sr-only">: {p.nombre} ({host})</span>
                      <Flecha dir="afuera" />
                    </a>
                  </div>
                </div>
              </details>
            )
          })}
        </div>
      </div>

      <div className="vista" aria-hidden>
        {PROYECTOS.map(p => (
          <img key={p.id} src={p.captura} alt="" loading="lazy" decoding="async" width={1440} height={900} />
        ))}
      </div>
    </section>
  )
}
