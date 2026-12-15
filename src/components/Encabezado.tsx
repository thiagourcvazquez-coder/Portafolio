import Lineas from './Lineas'

/** Encabezado de sección: línea de 1px, número y label chico a la izquierda, título grande corrido a la derecha. */
export default function Encabezado({ n, label, titulo, children }: { n: number; label: string; titulo: string; children?: React.ReactNode }) {
  return (
    <header className="sec-head">
      <p className="label">
        <span>{String(n).padStart(2, '0')}</span>
        {label}
      </p>
      <div className="sec-head-txt">
        <Lineas como="h2" texto={titulo} />
        {children}
      </div>
    </header>
  )
}
