import { TEXTOS, type Lang } from '@/lib/data'
import Reveal from './Reveal'
import TituloMascara from './TituloMascara'

// íconos de trazo: se dibujan al aparecer y tienen un gesto propio al pasar el mouse
const ICONOS = [
  // sitios: ventana de navegador
  <svg key="sitio" viewBox="0 0 32 32" className="ico ico-sitio">
    <rect x="3" y="5" width="26" height="22" rx="3" pathLength={1} />
    <path d="M3 11h26" pathLength={1} />
    <path className="mov" d="M8 16h12M8 21h8" pathLength={1} />
  </svg>,
  // reservas y pagos: calendario con check
  <svg key="reserva" viewBox="0 0 32 32" className="ico ico-reserva">
    <rect x="4" y="6" width="24" height="22" rx="3" pathLength={1} />
    <path d="M4 12h24M11 3v6M21 3v6" pathLength={1} />
    <path className="mov" d="M11 20l3.5 3.5L21 17" pathLength={1} />
  </svg>,
  // paneles: barras
  <svg key="panel" viewBox="0 0 32 32" className="ico ico-panel">
    <path d="M4 28h24" pathLength={1} />
    <path className="mov b1" d="M8 24V16" pathLength={1} />
    <path className="mov b2" d="M14 24V9" pathLength={1} />
    <path className="mov b3" d="M20 24V13" pathLength={1} />
    <path className="mov b4" d="M26 24V6" pathLength={1} />
  </svg>,
  // sistemas: código
  <svg key="codigo" viewBox="0 0 32 32" className="ico ico-codigo">
    <path className="izq" d="M11 9l-7 7 7 7" pathLength={1} />
    <path className="der" d="M21 9l7 7-7 7" pathLength={1} />
    <path className="mov" d="M18 6l-4 20" pathLength={1} />
  </svg>,
]

export default function Servicios({ lang }: { lang: Lang }) {
  const t = TEXTOS[lang]
  return (
    <section id="servicios" className="seccion servicios">
      <Reveal className="servicios-head">
        <TituloMascara>{t.servicios.titulo}</TituloMascara>
        <p>{t.servicios.sub}</p>
      </Reveal>
      <Reveal className="servicios-grid">
        {t.servicios.lista.map((s, i) => (
          <article key={s.t} className="servicio" style={{ ['--i' as string]: i }}>
            <span className="servicio-icono" aria-hidden>{ICONOS[i]}</span>
            <h3>{s.t}</h3>
            <p>{s.d}</p>
          </article>
        ))}
      </Reveal>
    </section>
  )
}
