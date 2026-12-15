'use client'

import { useEffect, useState, type RefObject } from 'react'

// solo se evalúa en el cliente (los módulos 3D cargan con ssr:false)
export const sinMovimiento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const punteroFino = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches

/** true mientras el elemento esté cerca del viewport: sirve para pausar el render 3D */
export function useEnVista(ref: RefObject<Element | null>, margen = '120px') {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: margen })
    io.observe(el)
    return () => io.disconnect()
  }, [ref, margen])
  return visible
}
