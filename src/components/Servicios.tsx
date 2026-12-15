import { TEXTOS, type Lang } from '@/lib/data'
import Encabezado from './Encabezado'

/** Cuatro servicios como índice: número, título y una línea; nada de tarjetas ni íconos. */
export default function Servicios({ lang }: { lang: Lang }) {
  const t = TEXTOS[lang]
  return (
    <section id="servicios" className="seccion">
      <div className="wrap">
        <Encabezado n={3} label={t.labels.servicios} titulo={t.servicios.sub} />
        <ol className="servicios">
          {t.servicios.lista.map((s, i) => (
            <li key={s.t} className="servicio">
              <span className="servicio-n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
