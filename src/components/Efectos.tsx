'use client'

import { useEffect, useRef } from 'react'

const lerp = (a: number, b: number, t: number) => a + (b - a) * t
// radio de la luz del fondo (la mitad de su tamaño en CSS)
const LUZ = 240

/**
 * Efectos globales de la página. Todo respeta prefers-reduced-motion y lo que depende
 * del mouse (cursor, botones magnéticos, tilt) solo corre con puntero fino.
 */
export default function Efectos() {
  const barra = useRef<HTMLDivElement>(null)
  const punto = useRef<HTMLDivElement>(null)
  const aro = useRef<HTMLDivElement>(null)
  const luz = useRef<HTMLDivElement>(null)

  // barra de progreso + revelado del nombre del footer + sección activa en el nav
  useEffect(() => {
    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const footer = document.querySelector<HTMLElement>('.footer')
    // data-scroll="pin": progreso mientras la sección está pineada (sticky);
    // data-scroll="salida": progreso mientras la sección sale por arriba
    const escenas = [...document.querySelectorAll<HTMLElement>('[data-scroll]')]
    const c01 = (x: number) => Math.min(1, Math.max(0, x))
    let raf = 0

    const medir = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - innerHeight
      barra.current?.style.setProperty('--p', String(max > 0 ? scrollY / max : 0))
      if (quieto) return
      if (footer) {
        const r = footer.getBoundingClientRect()
        footer.style.setProperty('--p', c01((innerHeight - r.top) / r.height).toFixed(3))
      }
      for (const el of escenas) {
        const r = el.getBoundingClientRect()
        if (r.bottom < -innerHeight || r.top > innerHeight * 2) continue
        const p = el.dataset.scroll === 'pin' ? -r.top / Math.max(1, r.height - innerHeight) : -r.top / r.height
        el.style.setProperty('--p', c01(p).toFixed(4))
      }
    }
    const pedir = () => { if (!raf) raf = requestAnimationFrame(medir) }
    medir()
    addEventListener('scroll', pedir, { passive: true })
    addEventListener('resize', pedir)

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

    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('scroll', pedir)
      removeEventListener('resize', pedir)
      io.disconnect()
    }
  }, [])

  // cursor, botones magnéticos y tilt 3D
  useEffect(() => {
    const ok = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    if (!ok.matches) return
    const html = document.documentElement
    const limpiezas: (() => void)[] = []

    // --- cursor: el punto va pegado, el aro lo sigue con lerp ---
    const mouse = { x: -100, y: -100 }
    const anillo = { x: -100, y: -100 }
    let visible = false
    let raf = 0
    const tick = () => {
      anillo.x = lerp(anillo.x, mouse.x, 0.18)
      anillo.y = lerp(anillo.y, mouse.y, 0.18)
      punto.current?.style.setProperty('translate', `${mouse.x}px ${mouse.y}px`)
      aro.current?.style.setProperty('translate', `${anillo.x}px ${anillo.y}px`)
      // la grilla de puntos del fondo se ilumina alrededor del cursor: la luz se traslada y su
      // patrón se compensa para quedar alineado con la grilla fija
      const l = luz.current
      if (l) {
        l.style.translate = `${anillo.x}px ${anillo.y}px`
        l.style.backgroundPosition = `${LUZ - anillo.x}px ${LUZ - anillo.y}px`
      }
      raf = Math.abs(anillo.x - mouse.x) + Math.abs(anillo.y - mouse.y) > 0.1 ? requestAnimationFrame(tick) : 0
    }
    const mover = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      mouse.x = e.clientX
      mouse.y = e.clientY
      if (!visible) {
        visible = true
        anillo.x = mouse.x
        anillo.y = mouse.y
        html.classList.add('cursor-on')
      }
      const sobre = (e.target as Element | null)?.closest?.('a, button, [data-tilt]')
      html.classList.toggle('cursor-hover', !!sobre)
      if (!raf) raf = requestAnimationFrame(tick)
    }
    const salir = () => { visible = false; html.classList.remove('cursor-on') }
    const bajar = () => html.classList.add('cursor-down')
    const subir = () => html.classList.remove('cursor-down')
    addEventListener('pointermove', mover, { passive: true })
    document.addEventListener('pointerleave', salir)
    addEventListener('pointerdown', bajar)
    addEventListener('pointerup', subir)
    limpiezas.push(() => {
      cancelAnimationFrame(raf)
      removeEventListener('pointermove', mover)
      document.removeEventListener('pointerleave', salir)
      removeEventListener('pointerdown', bajar)
      removeEventListener('pointerup', subir)
      html.classList.remove('cursor-on', 'cursor-hover', 'cursor-down', 'cursor-blob')
    })

    // --- botones magnéticos ---
    document.querySelectorAll<HTMLElement>('.btn').forEach(b => {
      const mov = (e: PointerEvent) => {
        const r = b.getBoundingClientRect()
        const x = (e.clientX - r.left - r.width / 2) * 0.3
        const y = (e.clientY - r.top - r.height / 2) * 0.4
        b.style.setProperty('--mx', `${x.toFixed(1)}px`)
        b.style.setProperty('--my', `${y.toFixed(1)}px`)
      }
      const fuera = () => {
        b.style.removeProperty('--mx')
        b.style.removeProperty('--my')
      }
      b.addEventListener('pointermove', mov)
      b.addEventListener('pointerleave', fuera)
      limpiezas.push(() => {
        b.removeEventListener('pointermove', mov)
        b.removeEventListener('pointerleave', fuera)
        fuera()
      })
    })

    // --- tilt 3D: rotación + brillo que sigue al cursor ---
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

  return (
    <>
      <div className="fondo" aria-hidden>
        <div ref={luz} className="fondo-luz" />
      </div>
      <div ref={barra} className="progreso" aria-hidden />
      <div ref={aro} className="cursor-aro" aria-hidden />
      <div ref={punto} className="cursor-punto" aria-hidden />
    </>
  )
}
