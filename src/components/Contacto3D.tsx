'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import type { Group } from 'three'
import { sinMovimiento, useEnVista } from '@/lib/movimiento'

const ACCENT = '#7cf5c8'
const QUIETO = sinMovimiento()
const N = 700

function Particulas() {
  const grupo = useRef<Group>(null)

  // cáscara esférica con algo de espesor, determinística para no "saltar" entre renders
  const posiciones = useMemo(() => {
    const a = new Float32Array(N * 3)
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const t = i * 2.399963
      const radio = 3 + Math.sin(i * 12.9898) * 0.35
      a.set([Math.cos(t) * r * radio, y * radio, Math.sin(t) * r * radio], i * 3)
    }
    return a
  }, [])

  useFrame((state, dt) => {
    const g = grupo.current
    if (!g || QUIETO) return
    g.rotation.y += dt * 0.06
    g.rotation.x += (state.pointer.y * 0.2 - g.rotation.x) * 0.02
  })

  return (
    <group ref={grupo} rotation={[0.3, 0, 0]}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[posiciones, 3]} />
        </bufferGeometry>
        <pointsMaterial color={ACCENT} size={0.035} sizeAttenuation transparent opacity={0.55} depthWrite={false} />
      </points>
      <mesh>
        <icosahedronGeometry args={[1.3, 1]} />
        <meshBasicMaterial color={ACCENT} wireframe transparent opacity={0.12} />
      </mesh>
    </group>
  )
}

export default function Contacto3D() {
  const caja = useRef<HTMLDivElement>(null)
  const visible = useEnVista(caja)
  // se monta la primera vez que entra en vista y después solo se pausa: no recrea el contexto WebGL
  const [montado, setMontado] = useState(false)
  useEffect(() => {
    if (visible) setMontado(true)
  }, [visible])
  return (
    <div ref={caja} style={{ position: 'absolute', inset: 0 }}>
      {montado && (
        <Canvas
          eventSource={document.body}
          eventPrefix="client"
          frameloop={QUIETO ? 'demand' : visible ? 'always' : 'never'}
          camera={{ position: [0, 0, 7], fov: 50 }}
          dpr={[1, 1.5]}
          gl={{ antialias: false, alpha: true }}
        >
          <Particulas />
        </Canvas>
      )}
    </div>
  )
}
