import { PROYECTOS, EXPERIMENTOS } from '@/lib/data'

export default function Proyectos() {
  return (
    <section id="trabajos" className="seccion">
      <h2>Lo que hice</h2>

      <div className="proyectos">
        {PROYECTOS.map(p => (
          <article key={p.nombre} className="proyecto">
            <div>
              <h3>
                <a href={p.url} target="_blank" rel="noopener noreferrer">{p.nombre}</a>
                <span className="anio">{p.anio}</span>
              </h3>
              <p>{p.texto}</p>
              <p className="stack">{p.stack}</p>
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="ir">Abrir el sitio →</a>
            </div>
            <a href={p.url} target="_blank" rel="noopener noreferrer" className="captura" tabIndex={-1}>
              <img src={p.captura} alt={`Captura de ${p.nombre}`} loading="lazy" />
            </a>
          </article>
        ))}
      </div>

      <h3 className="sub">Y otras cosas que armé</h3>
      <ul className="experimentos">
        {EXPERIMENTOS.map(e => (
          <li key={e.nombre}>
            <strong>{e.nombre}.</strong> {e.texto}
            <span className="stack">{e.stack}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
