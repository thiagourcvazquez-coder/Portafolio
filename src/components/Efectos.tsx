'use client'

import { useEffect } from 'react'

const FINO = '(hover: hover) and (pointer: fine)'
const QUIETO = '(prefers-reduced-motion: reduce)'
const CLICKEABLE = 'a, button, [role="button"], label, summary'

const tope = (v: number, m: number) => Math.max(-m, Math.min(m, v))

/**
 * Efectos globales:
 * - la píldora de abajo aparece cuando la presentación del hero ya pasó;
 * - sección activa en la barra y en la píldora;
 * - puntero fino (sin reduced-motion): un punto que sigue al cursor y, sobre un renglón cerrado
 *   de Trabajos, la captura de ese sitio flotando al lado, inclinada según la velocidad.
 */
export default function Efectos() {
  useEffect(() => {
    const pildora = document.querySelector<HTMLElement>('.pildora')
    const presenta = document.querySelector('.presenta')
    const links = [...document.querySelectorAll<HTMLAnchorElement>('.barra-links a, .pildora-link')]

    const ver = new IntersectionObserver(([e]) => {
      pildora?.classList.toggle('on', !e.isIntersecting && e.boundingClientRect.top < 0)
    })
    if (presenta) ver.observe(presenta)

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
      ver.disconnect()
      activo.disconnect()
    }
  }, [])

  useEffect(() => {
    const c = document.querySelector<HTMLElement>('.cursor')
    const vista = document.querySelector<HTMLElement>('.vista')
    if (!c || !vista || !matchMedia(FINO).matches || matchMedia(QUIETO).matches) return
    const imgs = [...vista.querySelectorAll('img')]
    const meta = { x: -200, y: -200 }
    const pos = { ...meta }
    const v = { ...meta }
    let f = 0
    let actual = -1

    const paso = () => {
      pos.x += (meta.x - pos.x) * 0.3
      pos.y += (meta.y - pos.y) * 0.3
      v.x += (meta.x - v.x) * 0.12
      v.y += (meta.y - v.y) * 0.12
      c.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0)`
      const giro = tope((meta.x - v.x) * 0.06, 9)
      vista.style.transform = `translate3d(${(v.x + 28).toFixed(1)}px, ${(v.y - vista.offsetHeight / 2).toFixed(1)}px, 0) rotate(${giro.toFixed(2)}deg)`
      const quieto = Math.abs(meta.x - v.x) + Math.abs(meta.y - v.y) < 0.3
      f = quieto ? 0 : requestAnimationFrame(paso)
    }

    /** decide qué mostrar según el elemento bajo el puntero */
    const evaluar = (el: Element | null) => {
      const fila = el?.closest?.<HTMLElement>('[data-vista]')
      const abierto = fila?.parentElement instanceof HTMLDetailsElement && fila.parentElement.open
      const i = fila && !abierto ? Number(fila.dataset.vista) : -1
      if (i !== actual) {
        if (i >= 0) imgs.forEach((img, j) => img.classList.toggle('on', j === i))
        vista.classList.toggle('on', i >= 0)
        actual = i
      }
      c.classList.toggle('oculto', i >= 0)
      c.classList.toggle('enlace', i < 0 && Boolean(el?.closest?.(CLICKEABLE)))
    }

    const mover = (e: PointerEvent) => {
      if (!c.classList.contains('on')) {
        pos.x = v.x = e.clientX
        pos.y = v.y = e.clientY
      }
      meta.x = e.clientX
      meta.y = e.clientY
      c.classList.add('on')
      evaluar(e.target as Element)
      if (!f) f = requestAnimationFrame(paso)
    }
    // al scrollear o abrir un caso el puntero no se mueve, pero lo que tiene debajo sí
    const revisar = () => {
      if (c.classList.contains('on')) evaluar(document.elementFromPoint(meta.x, meta.y))
    }
    const fuera = () => {
      c.classList.remove('on')
      evaluar(null)
    }
    const abajo = () => c.classList.add('presion')
    const arriba = () => c.classList.remove('presion')

    addEventListener('pointermove', mover, { passive: true })
    addEventListener('scroll', revisar, { passive: true })
    document.addEventListener('toggle', revisar, true)
    document.documentElement.addEventListener('pointerleave', fuera)
    addEventListener('pointerdown', abajo)
    addEventListener('pointerup', arriba)
    return () => {
      removeEventListener('pointermove', mover)
      removeEventListener('scroll', revisar)
      document.removeEventListener('toggle', revisar, true)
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
      'font: 800 14px Montserrat, sans-serif; color: #121211',
      'font: 400 13px Montserrat, sans-serif; color: #5c5851',
    )
  }, [])

  return null
}
