import { PROYECTOS, TEXTOS, type Lang } from '@/lib/data'
import Reveal from './Reveal'

export default function Proyectos({ lang }: { lang: Lang }) {
  const t = TEXTOS[lang].proyectos
  return (
    <section id="proyectos" className="seccion">
      <Reveal>
        <h2>{t.titulo}</h2>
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
            <Reveal key={p.id} className={`proyecto${i % 2 ? ' inv' : ''}`}>
              {p.url ? (
                <a href={p.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} className="p-media" data-tilt="6">
                  {marco}
                </a>
              ) : (
                <div className="p-media" data-tilt="6">{marco}</div>
              )}
              <div className="p-info">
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
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
