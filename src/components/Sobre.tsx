import { STACK, TEXTOS, type Lang } from '@/lib/data'

/** Quién soy: la frase, dos párrafos y dos tablas finas (recorrido y stack). */
export default function Sobre({ lang }: { lang: Lang }) {
  const t = TEXTOS[lang]
  const [primero, ...resto] = t.sobre.parrafos
  return (
    <section id="sobre" className="seccion sobre">
      <div className="wrap">
        <p className="rotulo">{t.sobre.label}</p>
        <h2 className="titulo-sec sobre-titulo">{t.sobre.titulo}</h2>

        <div className="sobre-grid">
          <div className="sobre-txt">
            <p className="sobre-lead">{primero}</p>
            {resto.map(p => <p key={p}>{p}</p>)}
          </div>

          <div className="tablas">
            <div className="tabla">
              <h3 className="rotulo">{t.sobre.recorrido}</h3>
              <ol>
                {t.sobre.etapas.map(e => (
                  <li key={e.donde}>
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
