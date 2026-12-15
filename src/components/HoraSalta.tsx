'use client'

import { useEffect, useState } from 'react'

const formato = new Intl.DateTimeFormat('es-AR', {
  timeZone: 'America/Argentina/Salta',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h23',
})

/** Hora local de Salta en vivo. En el servidor no hay hora: se pinta al hidratar, sin salto de ancho. */
export default function HoraSalta() {
  const [hora, setHora] = useState<string | null>(null)

  useEffect(() => {
    const tic = () => setHora(formato.format(new Date()))
    tic()
    const id = setInterval(tic, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <time className="hora" dateTime={hora ?? undefined} suppressHydrationWarning>
      {hora ?? '--:--:--'}
    </time>
  )
}
