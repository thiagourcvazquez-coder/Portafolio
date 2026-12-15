import { PROYECTOS, TEXTOS, type Lang } from '@/lib/data'
import Reveal from './Reveal'
import TituloMascara from './TituloMascara'

/**
 * En escritorio la sección se pinea y los proyectos pasan en horizontal con el scroll vertical;
 * cada captura entra girando en perspectiva (todo por CSS a partir de --p, que pone Efectos).
 * En mobile o con reduced-motion queda la lista vertical de siempre.
 */
export default function Proyectos({ lang }: { lang: Lang }) {
  const t = TEXTOS[lang].proyectos
  const n = PROYECTOS.length
  return (
    <section id="proyectos" className="proyectos-sec" data-scroll="pin" style={{ ['--n' as string]: n }}>
      <div className="proyectos-pin">
        <Reveal className="proyectos-head">
          <TituloMascara>{t.titulo}</TituloMascara>
          <div className="proyectos-meta" aria-hidden>
            <span className="proyectos-hint">{t.deslizar}</span>
            <span className="proyectos-barra"><i /></span>
            <span className="proyectos-total">{String(n).padStart(2, '0')}</span>
          </div>
        </Reveal>

        <div className="proyectos">
          {PROYECTOS.map((p, i) => {
            const tx = p[lang]
            const marco = (
              <span className="p-marco">
                <span className="p-barra" aria-hidden>
                  <i /><i /><i />
                  {p.url && <span>{new URL(p.url).host}</span>}
                </span>
                <img className="p-captura" src={p.captura ?? p.logo} alt={`${t.captura} ${p.nombre}`} loading="lazy" />
                <span className="brillo" aria-hidden />
              </span>
            )
            return (
              <article key={p.id} className={`proyecto${i % 2 ? ' inv' : ''}`} style={{ ['--i' as string]: i }}>
                <div className="p-pantalla">
                  {p.url ? (
                    <a href={p.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} className="p-media" data-tilt="6">
                      {marco}
                    </a>
                  ) : (
                    <div className="p-media" data-tilt="6">{marco}</div>
                  )}
                </div>
                <div className="p-info">
                  <span className="p-num" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
                  <h3>{p.nombre}</h3>
                  <p className="p-tipo">{tx.tipo} · {p.anio}</p>
                  <p className="p-resumen">{tx.resumen}</p>
                  <ul className="p-puntos">
                    {tx.puntos.map(s => <li key={s}>{s}</li>)}
                  </ul>
                  <ul className="p-stack" aria-label={t.tecnologias}>
                    {p.stack.map(s => <li key={s}>{s}</li>)}
                  </ul>
                  {p.url ? (
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                      {t.verSitio}
                    </a>
                  ) : (
                    <p className="p-tipo">{t.privado}</p>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
