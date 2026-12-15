/** Flecha de trazo: la usan botones y links; se mueve al pasar el mouse (ver .flecha en globals). */
export function Flecha({ dir = 'der' }: { dir?: 'der' | 'abajo' | 'afuera' }) {
  const d = dir === 'abajo' ? 'M12 5v14M6 13l6 6 6-6' : dir === 'afuera' ? 'M7 17L17 7M9 7h8v8' : 'M5 12h14M13 6l6 6-6 6'
  return (
    <svg viewBox="0 0 24 24" className={`flecha flecha-${dir}`} aria-hidden>
      <path d={d} />
    </svg>
  )
}
