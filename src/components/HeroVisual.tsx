'use client'

import dynamic from 'next/dynamic'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { Estado } from './Escena'

const Escena = dynamic(() => import('./Escena'), { ssr: false })

const FINO = '(hover: hover) and (pointer: fine)'
const QUIETO = '(prefers-reduced-motion: reduce)'
const tope = (v: number) => Math.max(-1, Math.min(1, v))

type Props = { capturas: string[]; mobiles: string[]; etiqueta: string; siguiente: string }

/**
 * Columna del 3D en el hero. Mientras three.js baja (se pide cuando el navegador está libre) se ve la
 * captura en un marco simple; si no hay WebGL, se queda eso. El 3D vive en su columna: nunca detrás del texto.
 */
export default function HeroVisual({ capturas, mobiles, etiqueta, siguiente }: Props) {
  const caja = useRef<HTMLDivElement>(null)
  const estado = useRef<Estado>({ px: 0, py: 0, scroll: 0 })
  const [montar, setMontar] = useState(false)
  const [listo, setListo] = useState(false)
  const [activo, setActivo] = useState(true)
  const [quieto, setQuieto] = useState(false)
  const [indice, setIndice] = useState(0)

  const pasar = useCallback(() => setIndice(i => (i + 1) % capturas.length), [capturas.length])
  const onListo = useCallback(() => setListo(true), [])

  useEffect(() => {
    const mq = matchMedia(QUIETO)
    const ver = () => setQuieto(mq.matches)
    ver()
    mq.addEventListener('change', ver)

    const ric = window.requestIdleCallback ?? ((f: () => void) => window.setTimeout(f, 300))
    const cic = window.cancelIdleCallback ?? window.clearTimeout
    const id = ric(() => setMontar(true))

    const io = new IntersectionObserver(([e]) => setActivo(e.isIntersecting))
    if (caja.current) io.observe(caja.current)

    const scroll = () => {
      estado.current.scroll = Math.max(0, Math.min(1, scrollY / (innerHeight * 0.9)))
    }
    const mover = (e: PointerEvent) => {
      estado.current.px = tope((e.clientX / innerWidth) * 2 - 1)
      estado.current.py = tope((e.clientY / innerHeight) * 2 - 1)
    }
    scroll()
    addEventListener('scroll', scroll, { passive: true })
    const fino = matchMedia(FINO).matches
    if (fino) addEventListener('pointermove', mover, { passive: true })

    return () => {
      mq.removeEventListener('change', ver)
      cic(id)
      io.disconnect()
      removeEventListener('scroll', scroll)
      if (fino) removeEventListener('pointermove', mover)
    }
  }, [])

  // cambia de sitio solo cada 5 s mientras se ve; tocar la pantalla reinicia la cuenta
  useEffect(() => {
    if (quieto || !activo || !listo) return
    const id = window.setTimeout(pasar, 5000)
    return () => window.clearTimeout(id)
  }, [quieto, activo, listo, indice, pasar])

  return (
    <div ref={caja} className={`escena${listo ? ' lista' : ''}`} role="group" aria-label={etiqueta} data-enter>
      <div className="escena-poster" aria-hidden>
        <img src={capturas[0]} alt="" width={1440} height={900} fetchPriority="high" />
      </div>
      {montar && (
        <div className="escena-canvas" aria-hidden>
          <Escena capturas={capturas} mobiles={mobiles} indice={indice} onPantalla={pasar} estado={estado} quieto={quieto} activo={activo} onListo={onListo} />
        </div>
      )}
      <button type="button" className="escena-pasar" onClick={pasar}>
        {siguiente}
      </button>
    </div>
  )
}
