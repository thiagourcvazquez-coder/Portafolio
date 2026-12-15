import { TEXTOS, type Lang } from '@/lib/data'

const dos = (n: number) => String(n).padStart(2, '0')

/** Qué armo: cuatro bloques en dos columnas, separados solo por líneas finas. */
export default function Servicios({ lang }: { lang: Lang }) {
  const t = TEXTOS[lang]
  return (
    <section id="servicios" className="seccion servicios">
      <div className="wrap">
        <header className="cabeza">
          <p className="rotulo">{t.servicios.label}</p>
          <h2 className="titulo-sec">{t.servicios.titulo}</h2>
        </header>
        <ol className="servicios-lista">
          {t.servicios.lista.map((s, i) => (
            <li key={s.t} className="servicio">
              <span className="servicio-n">{dos(i + 1)}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
