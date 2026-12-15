const TRAZOS = {
  der: 'M5 12h14M13 6l6 6-6 6',
  izq: 'M19 12H5M11 6l-6 6 6 6',
  abajo: 'M12 5v14M6 13l6 6 6-6',
  afuera: 'M7 17L17 7M9 7h8v8',
}

/** Flecha de trazo: la usan botones y links; se mueve al pasar el mouse (ver .flecha en globals). */
export function Flecha({ dir = 'der' }: { dir?: keyof typeof TRAZOS }) {
  return (
    <svg viewBox="0 0 24 24" className={`flecha flecha-${dir}`} aria-hidden>
      <path d={TRAZOS[dir]} />
    </svg>
  )
}
