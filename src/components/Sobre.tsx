import { Fragment } from 'react'
import { STACK, TEXTOS, type Lang } from '@/lib/data'

/**
 * Quién soy, en tinta: la banda entra como una cortina que se abre hacia los bordes y la frase grande
 * se va entintando palabra por palabra con el scroll (cada palabra tiene su propia view-timeline).
 */
export default function Sobre({ lang }: { lang: Lang }) {
  const t = TEXTOS[lang]
  const [primero, ...resto] = t.sobre.parrafos
  return (
    <section id="sobre" className="sobre">
      <div className="wrap">
        <p className="rotulo"><span>(02)</span>{t.sobre.label}</p>
        <h2 className="declaracion">
          {/* el espacio va afuera: dentro de un inline-block se perdería al final */}
          {t.sobre.titulo.split(' ').map((p, i) => (
            <Fragment key={i}>
              <span className="palabra">{p}</span>{' '}
            </Fragment>
          ))}
        </h2>

        <div className="sobre-grid">
          <div className="sobre-txt">
            <p className="sobre-lead">{primero}</p>
            {resto.map(p => <p key={p}>{p}</p>)}
          </div>

          <div className="tablas">
            <div className="tabla">
              <h3 className="rotulo">{t.sobre.recorrido}</h3>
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
              <h3 className="rotulo">{t.sobre.stack}</h3>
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
