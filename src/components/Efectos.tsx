'use client'

import { useEffect } from 'react'

const FINO = '(hover: hover) and (pointer: fine)'
const QUIETO = '(prefers-reduced-motion: reduce)'
const CLICKEABLE = 'a, button, [role="button"], label, summary'

/**
 * Efectos globales:
 * - la barra marca la sección activa y toma un filete cuando se scrollea;
 * - puntero fino (sin reduced-motion): un aro que sigue al cursor, crece sobre lo clickeable y
 *   sobre el carrusel dice "Arrastrá".
 */
export default function Efectos() {
  useEffect(() => {
    const barra = document.querySelector<HTMLElement>('.barra')
    const links = [...document.querySelectorAll<HTMLAnchorElement>('.barra-links a')]
    const scroll = () => barra?.classList.toggle('scrolleada', scrollY > 8)
    scroll()
    addEventListener('scroll', scroll, { passive: true })

    const activo = new IntersectionObserver(
      entries => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          for (const a of links) a.classList.toggle('activo', a.hash === `#${e.target.id}`)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    document.querySelectorAll('main section[id]').forEach(s => activo.observe(s))
    return () => {
      removeEventListener('scroll', scroll)
      activo.disconnect()
    }
  }, [])

  useEffect(() => {
    const c = document.querySelector<HTMLElement>('.cursor')
    if (!c || !matchMedia(FINO).matches || matchMedia(QUIETO).matches) return
    const meta = { x: -200, y: -200 }
    const pos = { ...meta }
    let f = 0

    const paso = () => {
      pos.x += (meta.x - pos.x) * 0.22
      pos.y += (meta.y - pos.y) * 0.22
      c.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0)`
      f = Math.abs(meta.x - pos.x) + Math.abs(meta.y - pos.y) < 0.2 ? 0 : requestAnimationFrame(paso)
    }

    const evaluar = (el: Element | null) => {
      const arrastre = Boolean(el?.closest?.('[data-cursor="arrastrar"]'))
      c.classList.toggle('arrastre', arrastre)
      c.classList.toggle('enlace', !arrastre && Boolean(el?.closest?.(CLICKEABLE)))
    }

    const mover = (e: PointerEvent) => {
      if (!c.classList.contains('on')) {
        pos.x = e.clientX
        pos.y = e.clientY
      }
      meta.x = e.clientX
      meta.y = e.clientY
      c.classList.add('on')
      evaluar(e.target as Element)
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
      es ? '%c¿Chusmeando el código? %cEscribime: thiagovazquezalm@gmail.com' : '%cPeeking at the code? %cSay hi: thiagovazquezalm@gmail.com',
      'font: 700 14px Montserrat, sans-serif; color: #141819',
      'font: 400 13px Montserrat, sans-serif; color: #2443e0',
    )
  }, [])

  return null
}
