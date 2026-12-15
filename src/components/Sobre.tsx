import { STACK, TEXTOS, type Lang } from '@/lib/data'
import Encabezado from './Encabezado'
import Lineas from './Lineas'

export default function Sobre({ lang }: { lang: Lang }) {
  const t = TEXTOS[lang]
  const [primero, ...resto] = t.sobre.parrafos
  return (
    <section id="sobre" className="seccion">
      <div className="wrap">
        <Encabezado n={2} label={t.labels.sobre} titulo={t.sobre.titulo} />

        <div className="sobre">
          <div className="sobre-txt">
            <Lineas como="p" className="sobre-lead" texto={primero} />
            {resto.map(p => <p key={p}>{p}</p>)}
          </div>

          <div className="sobre-tablas">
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
