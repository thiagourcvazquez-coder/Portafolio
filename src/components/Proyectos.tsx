import { PROYECTOS } from '@/lib/data'
import Reveal from './Reveal'

export default function Proyectos() {
  return (
    <section id="proyectos" className="seccion">
      <Reveal>
        <h2>Proyectos en producción</h2>
      </Reveal>

      <div className="proyectos">
        {PROYECTOS.map((p, i) => (
          <Reveal key={p.id} className={`proyecto${i % 2 ? ' inv' : ''}`}>
            {p.url ? (
              <a href={p.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} className="p-media" style={{ ['--c' as string]: p.color }}>
                <img src={p.captura ?? p.logo} alt={`Captura de ${p.nombre}`} loading="lazy" />
              </a>
            ) : (
              <div className="p-media" style={{ ['--c' as string]: p.color }}>
                <img src={p.captura ?? p.logo} alt={`Captura de ${p.nombre}`} loading="lazy" />
              </div>
            )}
            <div className="p-info">
              <h3>{p.nombre}</h3>
              <p className="p-tipo">{p.tipo} · {p.anio}</p>
              <p className="p-resumen">{p.resumen}</p>
              <ul className="p-puntos">
                {p.puntos.map(t => <li key={t}>{t}</li>)}
              </ul>
              <ul className="p-stack" aria-label="Tecnologías">
                {p.stack.map(s => <li key={s}>{s}</li>)}
              </ul>
              {p.url ? (
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  Ver sitio en vivo
                </a>
              ) : (
                <p className="p-tipo">Proyecto privado</p>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
