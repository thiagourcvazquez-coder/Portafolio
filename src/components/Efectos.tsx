'use client'

import { useEffect } from 'react'

/**
 * Efectos globales y discretos: sección activa en el nav y tilt con luz que sigue al cursor
 * en los elementos con [data-tilt]. El tilt solo corre con puntero fino y sin reduced-motion.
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

  // tilt 3D: rotación + brillo que sigue al cursor
  useEffect(() => {
    const ok = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    if (!ok.matches) return
    const limpiezas: (() => void)[] = []

    document.querySelectorAll<HTMLElement>('[data-tilt]').forEach(el => {
      const max = Number(el.dataset.tilt) || 8
      let f = 0
      let ev: PointerEvent | null = null
      const aplicar = () => {
        f = 0
        if (!ev) return
        const r = el.getBoundingClientRect()
        const px = (ev.clientX - r.left) / r.width
        const py = (ev.clientY - r.top) / r.height
        el.style.setProperty('--ry', `${((px - 0.5) * 2 * max).toFixed(2)}deg`)
        el.style.setProperty('--rx', `${((0.5 - py) * 2 * max).toFixed(2)}deg`)
        el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`)
        el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`)
      }
      const mov = (e: PointerEvent) => {
        ev = e
        el.classList.add('tilting')
        if (!f) f = requestAnimationFrame(aplicar)
      }
      const fuera = () => {
        ev = null
        cancelAnimationFrame(f)
        f = 0
        el.classList.remove('tilting')
        for (const v of ['--rx', '--ry', '--gx', '--gy']) el.style.removeProperty(v)
      }
      el.addEventListener('pointermove', mov)
      el.addEventListener('pointerleave', fuera)
      limpiezas.push(() => {
        el.removeEventListener('pointermove', mov)
        el.removeEventListener('pointerleave', fuera)
        fuera()
      })
    })

    return () => limpiezas.forEach(l => l())
  }, [])

  // un saludo para quien abre la consola
  useEffect(() => {
    const es = document.documentElement.lang === 'es'
    console.log(
      es ? '%c¿Mirando el código? %cHablemos: thiagovazquezalm@gmail.com' : "%cPeeking at the code? %cLet's talk: thiagovazquezalm@gmail.com",
      'font: 700 14px Montserrat, sans-serif; color: #7cf5c8',
      'font: 400 13px Montserrat, sans-serif; color: #9ba1ab',
    )
  }, [])

  return null
}
