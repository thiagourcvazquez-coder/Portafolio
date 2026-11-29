import { ANTES, SOBRE_MI } from '@/lib/data'

export default function Sobre() {
  return (
    <section id="sobre-mi" className="seccion">
      <h2>Sobre mí</h2>
      <div className="texto">
        {SOBRE_MI.map(t => <p key={t}>{t}</p>)}
        <p>
          <strong>{ANTES.rol} en {ANTES.empresa}</strong> <span className="gris">({ANTES.detalle})</span>.{' '}
          {ANTES.texto}{' '}
          <a href={ANTES.url} target="_blank" rel="noopener noreferrer">Campy en LinkedIn</a>.
        </p>
      </div>
    </section>
  )
}
