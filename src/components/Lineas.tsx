'use client'

import { Fragment, useEffect, useRef, type CSSProperties, type RefObject } from 'react'

type Props = {
  texto: string
  como?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
  className?: string
  /** retraso extra en ms (para encadenar con otro bloque) */
  demora?: number
  /** true: entra al cargar la página (hero), no al hacer scroll */
  alCargar?: boolean
}

/**
 * Texto que entra por línea con máscara. Cada palabra va en su propia máscara; después del
 * layout se agrupan por línea (offsetTop) y toda la línea sube junta con el mismo retraso.
 * Se recalcula al cambiar el ancho. Sin JS o con reduced-motion el texto se ve quieto.
 */
export default function Lineas({ texto, como = 'p', className = '', demora = 0, alCargar = false }: Props) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const palabras = [...el.querySelectorAll<HTMLElement>(':scope > .w')]

    const medir = () => {
      let linea = -1
      let top = -Infinity
      for (const w of palabras) {
        if (w.offsetTop > top + 2) {
          linea++
          top = w.offsetTop
        }
        w.style.setProperty('--l', String(linea))
      }
    }
    medir()
    const ro = new ResizeObserver(medir)
    ro.observe(el)

    // el hero entra con una animación CSS al cargar: no espera a que hidrate
    if (alCargar) return () => ro.disconnect()
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        el.classList.add('in')
        io.disconnect()
      },
      { rootMargin: '0px 0px -12% 0px' },
    )
    io.observe(el)
    return () => {
      ro.disconnect()
      io.disconnect()
    }
  }, [alCargar])

  const partes = texto.split(' ')
  // el tipo de etiqueta cambia, pero todas son HTMLElement: un solo tipo de ref alcanza
  const Tag = como as 'p'
  return (
    <Tag
      ref={ref as RefObject<HTMLParagraphElement>}
      className={`lineas${alCargar ? ' al-cargar' : ''} ${className}`}
      style={demora ? ({ '--demora': `${demora}ms` } as CSSProperties) : undefined}
    >
      {/* el espacio va fuera de la máscara: dentro de un inline-block se perdería al final */}
      {partes.map((p, i) => (
        <Fragment key={i}>
          <span className="w">
            <span>{p}</span>
          </span>
          {i < partes.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </Tag>
  )
}
