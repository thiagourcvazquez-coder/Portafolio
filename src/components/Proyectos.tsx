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
          const img = <img src={p.captura ?? p.logo} alt={`${t.captura} ${p.nombre}`} loading="lazy" />
          return (
            <Reveal key={p.id} className={`proyecto${i % 2 ? ' inv' : ''}`}>
              {p.url ? (
                <a href={p.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} className="p-media" style={{ ['--c' as string]: p.color }}>
                  {img}
                </a>
              ) : (
                <div className="p-media" style={{ ['--c' as string]: p.color }}>{img}</div>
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
