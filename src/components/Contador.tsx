'use client'

import { useEffect, useRef } from 'react'

/** Número que cuenta desde 0 cuando entra en vista. Sin JS o con reduced-motion muestra el valor final. */
export default function Contador({ valor }: { valor: number }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    el.textContent = '0'
    let raf = 0
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        const inicio = performance.now()
        const dur = 1400
        const paso = (t: number) => {
          const k = Math.min(1, (t - inicio) / dur)
          const suave = 1 - Math.pow(1 - k, 4)
          el.textContent = String(Math.round(suave * valor))
          if (k < 1) raf = requestAnimationFrame(paso)
        }
        raf = requestAnimationFrame(paso)
      },
      { threshold: 0.6 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
      el.textContent = String(valor)
    }
  }, [valor])

  return <span ref={ref}>{valor}</span>
}
