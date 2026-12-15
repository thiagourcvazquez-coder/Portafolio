'use client'

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent as ReactPointerEvent } from 'react'
import { Flecha } from './Iconos'

export type ItemCarrusel = {
  id: string
  nombre: string
  tipo: string
  resumen: string
  stack: string
  url: string
  host: string
  captura: string
}

type Textos = { resolvi: string; anterior: string; siguiente: string; verSitio: string; carrusel: string; de: string; con: string }

/** cuánto se corre cada tarjeta respecto de la anterior, en fracción de su ancho (igual en CSS y en el arrastre) */
const PASO = 0.66
const QUIETO = '(prefers-reduced-motion: reduce)'

const mod = (n: number, m: number) => ((n % m) + m) % m
const dos = (n: number) => String(n).padStart(2, '0')

/** distancia circular de la tarjeta i a la posición p: el carrusel no tiene punta */
function distancia(i: number, p: number, n: number) {
  let d = mod(i - p, n)
  if (d > n / 2) d -= n
  return d
}

/** coverflow: al centro de frente; a los costados giradas, más atrás y apagándose */
function estilo(d: number) {
  const a = Math.abs(d)
  const giro = Math.max(-1, Math.min(1, d)) * -32
  const opacidad = a <= 1 ? 1 - a * 0.35 : Math.max(0, 0.65 - (a - 1) * 1.4)
  return {
    transform: `translateX(${(d * PASO * 100).toFixed(2)}%) translateZ(${(-a * 220).toFixed(1)}px) rotateY(${giro.toFixed(2)}deg)`,
    opacity: opacidad.toFixed(3),
    zIndex: String(100 - Math.round(a * 10)),
  }
}

/**
 * Carrusel de trabajos en 3D (CSS, sin WebGL: las capturas se ven nítidas y funciona sin JS).
 * Se arrastra con mouse o dedo, con las flechas, con el teclado o tocando una tarjeta de costado.
 * La posición es continua y se anima por rAF escribiendo el estilo directo, sin re-render por cuadro.
 */
export default function Carrusel({ items, textos }: { items: ItemCarrusel[]; textos: Textos }) {
  const n = items.length
  const [activo, setActivo] = useState(0)
  const tarjetas = useRef<(HTMLElement | null)[]>([])
  const pos = useRef(0)
  const meta = useRef(0)
  const cuadro = useRef(0)
  const quieto = useRef(false)
  const arrastre = useRef<{ x: number; p: number; ancho: number; t: number; v: number; ultX: number; moviendo: boolean; id: number } | null>(null)
  const bloquearClick = useRef(false)

  const pintar = useCallback(
    (p: number) => {
      tarjetas.current.forEach((el, i) => {
        if (!el) return
        const e = estilo(distancia(i, p, n))
        el.style.transform = e.transform
        el.style.opacity = e.opacity
        el.style.zIndex = e.zIndex
      })
    },
    [n],
  )

  const animar = useCallback(() => {
    cancelAnimationFrame(cuadro.current)
    if (quieto.current) {
      pos.current = meta.current
      pintar(pos.current)
      return
    }
    let antes = performance.now()
    const paso = (ahora: number) => {
      const dt = Math.min(0.05, (ahora - antes) / 1000)
      antes = ahora
      pos.current += (meta.current - pos.current) * (1 - Math.exp(-dt * 9))
      if (Math.abs(meta.current - pos.current) < 0.0008) pos.current = meta.current
      pintar(pos.current)
      if (pos.current !== meta.current) cuadro.current = requestAnimationFrame(paso)
    }
    cuadro.current = requestAnimationFrame(paso)
  }, [pintar])

  const ir = useCallback(
    (destino: number) => {
      meta.current = destino
      setActivo(mod(Math.round(destino), n))
      animar()
    },
    [animar, n],
  )

  useEffect(() => {
    const mq = matchMedia(QUIETO)
    const ver = () => (quieto.current = mq.matches)
    ver()
    mq.addEventListener('change', ver)
    return () => {
      mq.removeEventListener('change', ver)
      cancelAnimationFrame(cuadro.current)
    }
  }, [])

  const abajo = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    const ancho = tarjetas.current[0]?.offsetWidth ?? 600
    cancelAnimationFrame(cuadro.current)
    arrastre.current = { x: e.clientX, ultX: e.clientX, p: pos.current, ancho: ancho * PASO, t: performance.now(), v: 0, moviendo: false, id: e.pointerId }
    bloquearClick.current = false
  }

  const mover = (e: ReactPointerEvent<HTMLDivElement>) => {
    const a = arrastre.current
    if (!a || a.id !== e.pointerId) return
    const dx = e.clientX - a.x
    if (!a.moviendo) {
      if (Math.abs(dx) < 6) return
      // recién al moverse se captura el puntero: un toque simple sigue siendo un click en la tarjeta
      a.moviendo = true
      bloquearClick.current = true
      e.currentTarget.setPointerCapture(e.pointerId)
      e.currentTarget.classList.add('arrastrando')
    }
    const ahora = performance.now()
    const dt = Math.max(1, ahora - a.t)
    a.v = 0.8 * ((e.clientX - a.ultX) / dt) + 0.2 * a.v
    a.ultX = e.clientX
    a.t = ahora
    pos.current = a.p - dx / a.ancho
    meta.current = pos.current
    pintar(pos.current)
  }

  const soltar = (e: ReactPointerEvent<HTMLDivElement>) => {
    const a = arrastre.current
    if (!a || a.id !== e.pointerId) return
    arrastre.current = null
    e.currentTarget.classList.remove('arrastrando')
    if (!a.moviendo) return
    // un tirón rápido avanza una tarjeta más, nunca más de dos
    const empuje = Math.max(-1.5, Math.min(1.5, (-a.v * 220) / a.ancho))
    const destino = Math.round(pos.current + empuje)
    ir(Math.max(Math.round(a.p) - 2, Math.min(Math.round(a.p) + 2, destino)))
  }

  const teclas = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') ir(Math.round(meta.current) + 1)
    else if (e.key === 'ArrowLeft') ir(Math.round(meta.current) - 1)
    else return
    e.preventDefault()
  }

  const tocar = (i: number) => (e: MouseEvent) => {
    if (bloquearClick.current) {
      e.preventDefault()
      bloquearClick.current = false
      return
    }
    const d = distancia(i, meta.current, n)
    if (Math.abs(d) > 0.5) {
      e.preventDefault()
      ir(Math.round(meta.current + d))
    }
  }

  const it = items[activo]

  return (
    <div className="carrusel">
      <div
        className="car-escenario"
        role="region"
        aria-roledescription="carrusel"
        aria-label={textos.carrusel}
        tabIndex={0}
        onKeyDown={teclas}
        onPointerDown={abajo}
        onPointerMove={mover}
        onPointerUp={soltar}
        onPointerCancel={soltar}
        data-cursor="arrastrar"
      >
        <div className="car-pista">
          {items.map((p, i) => (
            <a
              key={p.id}
              ref={el => {
                tarjetas.current[i] = el
              }}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="car-tarjeta"
              style={estilo(distancia(i, 0, n))}
              onClick={tocar(i)}
              draggable={false}
              tabIndex={-1}
              aria-hidden
            >
              <img src={p.captura} alt="" width={1440} height={900} loading={i < 2 || i === n - 1 ? 'eager' : 'lazy'} decoding="async" draggable={false} />
            </a>
          ))}
        </div>
      </div>

      <div className="car-pie wrap">
        <div className="car-info" aria-live="polite">
          <div key={it.id} className="car-cambio">
            <p className="car-n">
              {dos(activo + 1)} <span>/ {dos(n)}</span>
              <span className="sr-only"> ({activo + 1} {textos.de} {n})</span>
            </p>
            <h3 className="car-nombre">{it.nombre}</h3>
            <p className="car-tipo">{it.tipo}</p>
          </div>
          <div key={`${it.id}-r`} className="car-cambio car-resumen">
            <p className="rotulo">{textos.resolvi}</p>
            <p>{it.resumen}</p>
            <p className="car-stack">
              <span className="sr-only">{textos.con}: </span>
              {it.stack}
            </p>
          </div>
        </div>

        <div className="car-acciones">
          <a href={it.url} target="_blank" rel="noopener noreferrer" className="btn">
            {textos.verSitio}
            <span className="sr-only">: {it.nombre} ({it.host})</span>
            <Flecha dir="afuera" />
          </a>
          <div className="car-flechas">
            <button type="button" className="car-flecha" onClick={() => ir(Math.round(meta.current) - 1)} aria-label={textos.anterior}>
              <Flecha dir="izq" />
            </button>
            <button type="button" className="car-flecha" onClick={() => ir(Math.round(meta.current) + 1)} aria-label={textos.siguiente}>
              <Flecha />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
