'use client'

import { useEffect, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import type { Group, Mesh, MeshBasicMaterial } from 'three'
import { punteroFino, sinMovimiento, useEnVista } from '@/lib/movimiento'

const ACCENT = '#7cf5c8'
// este módulo solo carga en el cliente (dynamic ssr:false)
const QUIETO = sinMovimiento()
const FINO = punteroFino()

// el canvas mide 1.7 veces la foto: con la cámara en z=6 y fov 35 la foto ocupa un radio de ~1.11
const R_FRENTE = 1.34
const R_INCLINADO = 1.62
const INCLINACION = 1.12

const salida = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3)

function Orbita() {
  const grupo = useRef<Group>(null)
  const inclinado = useRef<Group>(null)
  const satelite = useRef<Mesh>(null)
  const matFrente = useRef<MeshBasicMaterial>(null)
  const matInclinado = useRef<MeshBasicMaterial>(null)
  const matSatelite = useRef<MeshBasicMaterial>(null)
  const puntero = useRef({ x: 0, y: 0 })
  const inicio = useRef<number | null>(null)

  useEffect(() => {
    if (!FINO || QUIETO) return
    const mover = (e: PointerEvent) => {
      puntero.current.x = (e.clientX / innerWidth) * 2 - 1
      puntero.current.y = (e.clientY / innerHeight) * 2 - 1
    }
    addEventListener('pointermove', mover, { passive: true })
    return () => removeEventListener('pointermove', mover)
  }, [])

  useFrame((state, dt) => {
    const g = grupo.current
    const k = inclinado.current
    const s = satelite.current
    if (!g || !k || !s) return

    // entrada: los aros aparecen y se asientan una sola vez
    inicio.current ??= state.clock.elapsedTime
    const e = QUIETO ? 1 : salida((state.clock.elapsedTime - inicio.current - 0.25) / 1.4)
    g.scale.setScalar(0.88 + e * 0.12)
    if (matFrente.current) matFrente.current.opacity = 0.55 * e
    if (matInclinado.current) matInclinado.current.opacity = 0.32 * e
    if (matSatelite.current) matSatelite.current.opacity = 0.9 * e

    if (QUIETO) return
    const p = puntero.current
    g.rotation.y += (p.x * 0.35 - g.rotation.y) * 0.05
    g.rotation.x += (p.y * 0.3 - g.rotation.x) * 0.05
    k.rotation.y += dt * 0.12
    const a = state.clock.elapsedTime * 0.45
    s.position.set(Math.cos(a) * R_INCLINADO, Math.sin(a) * R_INCLINADO, 0)
  })

  return (
    <group ref={grupo}>
      {/* aro casi de frente: enmarca la foto sin tocarla */}
      <mesh rotation={[0.22, 0, 0]}>
        <torusGeometry args={[R_FRENTE, 0.006, 6, 180]} />
        <meshBasicMaterial ref={matFrente} color={ACCENT} transparent opacity={0} />
      </mesh>
      {/* aro inclinado: pasa por detrás de la foto y le da profundidad */}
      <group ref={inclinado}>
        <group rotation={[INCLINACION, 0.28, 0]}>
          <mesh>
            <torusGeometry args={[R_INCLINADO, 0.005, 6, 200]} />
            <meshBasicMaterial ref={matInclinado} color="#ffffff" transparent opacity={0} />
          </mesh>
          <mesh ref={satelite} position={[R_INCLINADO, 0, 0]}>
            <sphereGeometry args={[0.045, 16, 16]} />
            <meshBasicMaterial ref={matSatelite} color={ACCENT} transparent opacity={0} />
          </mesh>
        </group>
      </group>
    </group>
  )
}

export default function Orbita3D() {
  const caja = useRef<HTMLDivElement>(null)
  const visible = useEnVista(caja, '0px')
  return (
    <div ref={caja} style={{ position: 'absolute', inset: 0 }}>
      <Canvas
        frameloop={QUIETO ? 'demand' : visible ? 'always' : 'never'}
        camera={{ position: [0, 0, 6], fov: 35 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <Orbita />
      </Canvas>
    </div>
  )
}
