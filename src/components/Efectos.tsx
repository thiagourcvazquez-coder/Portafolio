'use client'

import { useEffect } from 'react'

const FINO = '(hover: hover) and (pointer: fine)'
const QUIETO = '(prefers-reduced-motion: reduce)'
const CLICKEABLE = 'a, button, [role="button"], label, summary'

/**
 * Efectos globales y discretos:
 * - sección activa en el nav;
 * - cursor sutil: un punto que sigue al puntero y crece sobre lo clickeable (solo puntero fino, sin reduced-motion);
 * - foto del hero que se revela a color alrededor del cursor ([data-revelar], solo puntero fino).
 */
export default function Efectos() {
  // sección activa en el nav
  useEffect(() => {
    const links = [...document.querySelectorAll<HTMLAnchorElement>('.nav-links a')]
    const io = new IntersectionObserver(
      entries => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          for (const a of links) a.classList.toggle('activo', a.hash === `#${e.target.id}`)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    document.querySelectorAll('main section[id]').forEach(s => io.observe(s))
    return () => io.disconnect()
  }, [])

  // cursor: lerp hacia el puntero; crece sobre links y botones, se esconde al salir de la ventana
  useEffect(() => {
    const c = document.querySelector<HTMLElement>('.cursor')
    if (!c || !matchMedia(FINO).matches || matchMedia(QUIETO).matches) return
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
      c.classList.toggle('sobre', Boolean((e.target as Element).closest?.(CLICKEABLE)))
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

  // foto: el color aparece en un círculo que sigue al cursor sobre la foto
  useEffect(() => {
    if (!matchMedia(FINO).matches) return
    const limpiezas: (() => void)[] = []
    document.querySelectorAll<HTMLElement>('[data-revelar]').forEach(el => {
      let f = 0
      let ev: PointerEvent | null = null
      const aplicar = () => {
        f = 0
        if (!ev) return
        const r = el.getBoundingClientRect()
        el.style.setProperty('--rx', `${(((ev.clientX - r.left) / r.width) * 100).toFixed(1)}%`)
        el.style.setProperty('--ry', `${(((ev.clientY - r.top) / r.height) * 100).toFixed(1)}%`)
      }
      const mov = (e: PointerEvent) => {
        ev = e
        el.classList.add('revelando')
        if (!f) f = requestAnimationFrame(aplicar)
      }
      const fuera = () => {
        ev = null
        el.classList.remove('revelando')
      }
      el.addEventListener('pointermove', mov)
      el.addEventListener('pointerleave', fuera)
      limpiezas.push(() => {
        el.removeEventListener('pointermove', mov)
        el.removeEventListener('pointerleave', fuera)
        cancelAnimationFrame(f)
      })
    })
    return () => limpiezas.forEach(l => l())
  }, [])

  // un saludo para quien abre la consola
  useEffect(() => {
    const es = document.documentElement.lang === 'es'
    console.log(
      es ? '%c¿Mirando el código? %cHablemos: thiagovazquezalm@gmail.com' : "%cPeeking at the code? %cLet's talk: thiagovazquezalm@gmail.com",
      'font: 700 14px Montserrat, sans-serif; color: #d2470f',
      'font: 400 13px Montserrat, sans-serif; color: #6b635a',
    )
  }, [])

  return null
}
