import type { ReactNode } from 'react'

/** h2 que entra desde abajo recortado por su propia caja (dentro de un Reveal). */
export default function TituloMascara({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`t-mascara ${className}`}>
      <span>{children}</span>
    </h2>
  )
}
