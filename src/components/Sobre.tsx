import { STACK, TEXTOS, type Lang } from '@/lib/data'
import Lineas from './Lineas'

/** Quién soy, sobre hueso: el título grande a la izquierda, el texto y dos tablas cortas a la derecha. */
export default function Sobre({ lang }: { lang: Lang }) {
  const t = TEXTOS[lang]
  const [primero, ...resto] = t.sobre.parrafos
  return (
    <section id="sobre" className="sobre claro">
      <div className="wrap sobre-grid">
        <header className="sobre-head">
          <p className="label"><span>02</span>{t.sobre.label}</p>
          <Lineas como="h2" texto={t.sobre.titulo} />
        </header>

        <div className="sobre-txt">
          <p className="sobre-lead">{primero}</p>
          {resto.map(p => <p key={p}>{p}</p>)}

          <div className="tablas">
            <div className="tabla">
              <h3 className="label">{t.sobre.recorrido}</h3>
              <ol>
                {t.sobre.etapas.map((e, i) => (
                  <li key={e.donde} className={i === t.sobre.etapas.length - 1 ? 'hoy' : undefined}>
                    <span className="tabla-k">{e.cuando}</span>
                    <span>
                      <strong>{e.donde}</strong>
                      <span className="tabla-d">{e.que}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="tabla">
              <h3 className="label">{t.sobre.stack}</h3>
              <ul>
                {STACK.map((grupo, i) => (
                  <li key={t.sobre.grupos[i]}>
                    <span className="tabla-k">{t.sobre.grupos[i]}</span>
                    <span>{grupo.join(', ')}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
