'use client'

import { useEffect, useRef, useState } from 'react'

const FINO = '(hover: hover) and (pointer: fine) and (min-width: 861px)'

/**
 * Captura que flota junto al cursor mientras se recorre la lista de proyectos.
 * Sigue al puntero con retraso (lerp) y se inclina apenas según la velocidad horizontal.
 * Solo con puntero fino; con reduced-motion aparece en el lugar, sin seguir ni inclinarse.
 */
export default function VistaFlotante({ imagenes }: { imagenes: string[] }) {
  const caja = useRef<HTMLDivElement>(null)
  const [activa, setActiva] = useState<number | null>(null)

  useEffect(() => {
    const el = caja.current
    const lista = document.querySelector<HTMLElement>('[data-vista]')
    if (!el || !lista) return
    const mq = window.matchMedia(FINO)
    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!mq.matches) return

    const meta = { x: 0, y: 0 }
    const punto = { x: 0, y: 0 }
    const pos = { x: 0, y: 0 }
    let f = 0
    let visible = false

    const pintar = () => {
      const vx = meta.x - pos.x
      pos.x += vx * 0.14
      pos.y += (meta.y - pos.y) * 0.14
      const giro = quieto ? 0 : Math.max(-8, Math.min(8, vx * 0.04))
      el.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0) rotate(${giro.toFixed(2)}deg)`
      f = visible && Math.abs(vx) + Math.abs(meta.y - pos.y) > 0.3 ? requestAnimationFrame(pintar) : 0
    }

    const actualizar = (debajo: Element | null) => {
      const fila = debajo?.closest<HTMLElement>('[data-vista-i]')
      if (!fila || !lista.contains(fila)) return salir()
      if (quieto || !visible) {
        pos.x = meta.x
        pos.y = meta.y
      }
      visible = true
      setActiva(Number(fila.dataset.vistaI))
      if (!f) f = requestAnimationFrame(pintar)
    }
    // la captura va a la derecha del cursor, centrada en alto y siempre dentro de la ventana
    const mover = (e: PointerEvent) => {
      const w = el.offsetWidth
      const h = el.offsetHeight
      meta.x = Math.min(e.clientX + 28, innerWidth - w - 24)
      meta.y = Math.max(16, Math.min(e.clientY - h / 2, innerHeight - h - 16))
      punto.x = e.clientX
      punto.y = e.clientY
      actualizar(e.target as Element)
    }
    const salir = () => {
      visible = false
      setActiva(null)
    }
    // con la rueda la lista se mueve bajo un cursor quieto: mirar qué fila quedó debajo
    const scroll = () => {
      if (visible) actualizar(document.elementFromPoint(punto.x, punto.y))
    }

    lista.addEventListener('pointermove', mover)
    lista.addEventListener('pointerleave', salir)
    addEventListener('scroll', scroll, { passive: true })
    return () => {
      lista.removeEventListener('pointermove', mover)
      lista.removeEventListener('pointerleave', salir)
      removeEventListener('scroll', scroll)
      cancelAnimationFrame(f)
    }
  }, [])

  return (
    <div ref={caja} className={`vista${activa === null ? '' : ' on'}`} aria-hidden>
      {imagenes.map((src, i) => (
        <img key={src} src={src} alt="" decoding="async" className={i === activa ? 'activa' : undefined} />
      ))}
    </div>
  )
}
