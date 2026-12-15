'use client'

import { useEffect } from 'react'

const FINO = '(hover: hover) and (pointer: fine)'
const QUIETO = '(prefers-reduced-motion: reduce)'
const CLICKEABLE = 'a, button, [role="button"], label, summary'

/** Marca con .activo el link cuyo destino está cruzando la mitad de la pantalla. */
function marcarActivo(links: HTMLAnchorElement[], destinos: Element[], margen: string) {
  const io = new IntersectionObserver(
    entries => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        for (const a of links) a.classList.toggle('activo', a.hash === `#${e.target.id}`)
      }
    },
    { rootMargin: margen },
  )
  destinos.forEach(d => io.observe(d))
  return io
}

/**
 * Efectos globales y discretos:
 * - sección activa en el nav y caso activo en el índice de trabajos;
 * - puntero fino: un punto que sigue al cursor, crece sobre lo clickeable y sobre una captura
 *   se vuelve una etiqueta con el texto de [data-cursor] (solo puntero fino, sin reduced-motion).
 */
export default function Efectos() {
  useEffect(() => {
    const nav = marcarActivo(
      [...document.querySelectorAll<HTMLAnchorElement>('.nav-links a')],
      [...document.querySelectorAll('main > section[id]')],
      '-45% 0px -50% 0px',
    )
    const indice = marcarActivo(
      [...document.querySelectorAll<HTMLAnchorElement>('[data-indice]')],
      [...document.querySelectorAll('.caso')],
      '-40% 0px -55% 0px',
    )
    return () => {
      nav.disconnect()
      indice.disconnect()
    }
  }, [])

  // cursor: lerp hacia el puntero; se esconde al salir de la ventana
  useEffect(() => {
    const c = document.querySelector<HTMLElement>('.cursor')
    const txt = c?.querySelector<HTMLElement>('.cursor-txt')
    if (!c || !txt || !matchMedia(FINO).matches || matchMedia(QUIETO).matches) return
    const meta = { x: -100, y: -100 }
    const pos = { ...meta }
    let f = 0
    const paso = () => {
      pos.x += (meta.x - pos.x) * 0.22
      pos.y += (meta.y - pos.y) * 0.22
      c.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0)`
      f = Math.abs(meta.x - pos.x) + Math.abs(meta.y - pos.y) > 0.2 ? requestAnimationFrame(paso) : 0
    }
    const mover = (e: PointerEvent) => {
      if (!c.classList.contains('on')) {
        pos.x = e.clientX
        pos.y = e.clientY
      }
      meta.x = e.clientX
      meta.y = e.clientY
      c.classList.add('on')
      const el = e.target as Element
      const etiqueta = el.closest?.<HTMLElement>('[data-cursor]')?.dataset.cursor
      if (etiqueta && txt.textContent !== etiqueta) txt.textContent = etiqueta
      c.classList.toggle('etiqueta', Boolean(etiqueta))
      c.classList.toggle('sobre', !etiqueta && Boolean(el.closest?.(CLICKEABLE)))
      if (!f) f = requestAnimationFrame(paso)
    }
    const fuera = () => c.classList.remove('on')
    const abajo = () => c.classList.add('presion')
    const arriba = () => c.classList.remove('presion')
    addEventListener('pointermove', mover, { passive: true })
    document.documentElement.addEventListener('pointerleave', fuera)
    addEventListener('pointerdown', abajo)
    addEventListener('pointerup', arriba)
    return () => {
      removeEventListener('pointermove', mover)
      document.documentElement.removeEventListener('pointerleave', fuera)
      removeEventListener('pointerdown', abajo)
      removeEventListener('pointerup', arriba)
      cancelAnimationFrame(f)
    }
  }, [])

  // un saludo para quien abre la consola
  useEffect(() => {
    const es = document.documentElement.lang === 'es'
    console.log(
      es ? '%c¿Chusmeando el código? %cEscribime: thiagovazquezalm@gmail.com' : "%cPeeking at the code? %cSay hi: thiagovazquezalm@gmail.com",
      'font: 700 14px Montserrat, sans-serif; color: #a51e1e',
      'font: 400 13px Montserrat, sans-serif; color: #5f5a52',
    )
  }, [])

  return null
}
