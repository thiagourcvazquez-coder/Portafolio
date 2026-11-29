import { QUE_HAGO } from '@/lib/data'

export default function Servicios() {
  return (
    <section id="servicios" className="seccion">
      <h2>En qué te puedo ayudar</h2>
      <ul className="lista">
        {QUE_HAGO.map(t => <li key={t}>{t}</li>)}
      </ul>
    </section>
  )
}
