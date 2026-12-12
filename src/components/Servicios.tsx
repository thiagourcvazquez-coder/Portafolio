import { SERVICIOS, STACK } from '@/lib/data'
import Reveal from './Reveal'

export default function Servicios() {
  return (
    <>
      <section id="servicios" className="seccion servicios">
        <Reveal className="servicios-head">
          <h2>Servicios</h2>
          <p>De la idea al deploy, con Next.js, React y Supabase.</p>
        </Reveal>
        <div className="servicios-lista">
          {SERVICIOS.map(s => (
            <Reveal key={s.t} className="servicio">
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <div className="marquee">
        <ul className="marquee-track" aria-label="Tecnologías">
          {STACK.map(t => <li key={t}><span>{t}</span></li>)}
          {STACK.map(t => <li key={`${t}-2`} aria-hidden><span>{t}</span></li>)}
        </ul>
      </div>
    </>
  )
}
