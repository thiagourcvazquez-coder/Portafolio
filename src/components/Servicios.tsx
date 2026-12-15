import { TEXTOS, type Lang } from '@/lib/data'
import Lineas from './Lineas'

/** Qué armo: cuatro renglones: título grande y una línea. Sin tarjetas ni íconos. */
export default function Servicios({ lang }: { lang: Lang }) {
  const t = TEXTOS[lang]
  return (
    <section id="servicios" className="servicios claro">
      <div className="wrap">
        <header className="sec-head">
          <p className="label"><span>03</span>{t.servicios.label}</p>
          <Lineas como="h2" texto={t.servicios.titulo} />
        </header>
        <ol className="servicios-lista">
          {t.servicios.lista.map(s => (
            <li key={s.t} className="servicio">
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
