import { STACK, TEXTOS, type Lang } from '@/lib/data'
import Reveal from './Reveal'

export default function Servicios({ lang }: { lang: Lang }) {
  const t = TEXTOS[lang]
  return (
    <>
      <section id="servicios" className="seccion servicios">
        <Reveal className="servicios-head">
          <h2>{t.servicios.titulo}</h2>
          <p>{t.servicios.sub}</p>
        </Reveal>
        <div className="servicios-lista">
          {t.servicios.lista.map(s => (
            <Reveal key={s.t} className="servicio">
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <div className="marquee">
        <ul className="marquee-track" aria-label={t.proyectos.tecnologias}>
          {STACK.map(s => <li key={s}><span>{s}</span></li>)}
          {STACK.map(s => <li key={`${s}-2`} aria-hidden><span>{s}</span></li>)}
        </ul>
      </div>
    </>
  )
}
