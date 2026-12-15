'use client'

import { useMemo, useRef, type RefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { MeshBasicMaterial, MeshStandardMaterial, Vector2, type Group, type Material, type Mesh } from 'three'
import { punteroFino, sinMovimiento, useEnVista } from '@/lib/movimiento'

const ACCENT = '#7cf5c8'
// este módulo solo carga en el cliente (dynamic ssr:false)
const QUIETO = sinMovimiento()
const FINO = punteroFino()

type Uniforms = { uTime: { value: number }; uAmp: { value: number } }
// una sola escena hero por página: los uniforms y el último puntero viven a nivel módulo
const u: Uniforms = { uTime: { value: 0 }, uAmp: { value: 0.05 } }
const previo = new Vector2()

/** desplaza los vértices a lo largo de la normal con un ruido barato: mismo shader para el sólido y el wireframe */
function deformar<M extends Material>(mat: M, u: Uniforms): M {
  mat.onBeforeCompile = shader => {
    shader.uniforms.uTime = u.uTime
    shader.uniforms.uAmp = u.uAmp
    shader.vertexShader = 'uniform float uTime;\nuniform float uAmp;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      float n = sin(position.x * 2.1 + uTime) * sin(position.y * 1.7 + uTime * 1.3) * sin(position.z * 2.3 + uTime * 0.8);
      transformed += normal * n * uAmp;`,
    )
  }
  return mat
}

const FIGURAS = [
  { pos: [2.2, 1.1, -0.6], speed: 2, float: 1.4, tipo: 'ico' },
  { pos: [-2.1, -1, 0.3], speed: 1.6, float: 1.2, tipo: 'octa' },
  { pos: [-1.6, 1.6, -1], speed: 2.4, float: 1, tipo: 'toro' },
  { pos: [1.7, -1.5, 0.4], speed: 1.8, float: 1.1, tipo: 'cubo' },
] as const

function Figura({ base, centro, tipo }: { base: readonly number[]; centro: RefObject<Group | null>; tipo: string }) {
  const ref = useRef<Mesh>(null)
  const { viewport, pointer } = useThree()

  useFrame((_, dt) => {
    const m = ref.current
    if (!m || QUIETO) return
    m.rotation.x += dt * 0.5
    m.rotation.y += dt * 0.35
    // posición del cursor en el plano z=0, en el espacio local del grupo
    const g = centro.current
    const esc = g?.scale.x ?? 1
    const cx = ((pointer.x * viewport.width) / 2 - (g?.position.x ?? 0)) / esc
    const cy = ((pointer.y * viewport.height) / 2 - (g?.position.y ?? 0)) / esc
    const dx = base[0] - cx
    const dy = base[1] - cy
    const d = Math.hypot(dx, dy) || 1
    // se aparta del cursor cuando lo tiene cerca
    const empuje = FINO ? Math.max(0, 1.6 - d) * 0.5 : 0
    m.position.x += (base[0] + (dx / d) * empuje - m.position.x) * 0.08
    m.position.y += (base[1] + (dy / d) * empuje - m.position.y) * 0.08
    const s = 1 + empuje * 0.25
    m.scale.setScalar(m.scale.x + (s - m.scale.x) * 0.1)
  })

  return (
    <mesh ref={ref} position={base as [number, number, number]}>
      {tipo === 'ico' && <icosahedronGeometry args={[0.28, 0]} />}
      {tipo === 'octa' && <octahedronGeometry args={[0.22, 0]} />}
      {tipo === 'toro' && <torusGeometry args={[0.18, 0.05, 12, 32]} />}
      {tipo === 'cubo' && <boxGeometry args={[0.24, 0.24, 0.24]} />}
      {tipo === 'octa' || tipo === 'cubo'
        ? <meshStandardMaterial color="#ffffff" metalness={0.6} roughness={0.2} flatShading />
        : <meshStandardMaterial color={ACCENT} emissive={ACCENT} emissiveIntensity={0.5} flatShading />}
    </mesh>
  )
}

function Escena() {
  const grupo = useRef<Group>(null)
  const nudo = useRef<Group>(null)
  const size = useThree(s => s.size)
  const ancho = size.width > 860


  useFrame((state, dt) => {
    const g = grupo.current
    const k = nudo.current
    if (!g || !k || QUIETO) return
    const p = FINO ? state.pointer : { x: 0, y: 0 }
    u.uTime.value += dt * 0.9

    // parallax del grupo + rotación que sigue al mouse, con lerp
    const base = ancho ? 2.9 : 0
    g.position.x += (base + p.x * 0.5 - g.position.x) * 0.04
    g.position.y += (p.y * 0.3 - g.position.y) * 0.04
    k.rotation.y += dt * 0.15
    k.rotation.x += (-p.y * 0.5 - k.rotation.x) * 0.05
    k.rotation.z += (p.x * 0.35 - k.rotation.z) * 0.05

    // cuanto más rápido se mueve el cursor, más se deforma (y vuelve solo)
    const vel = FINO ? Math.min(previo.distanceTo(state.pointer) / Math.max(dt, 0.001), 6) : 0
    previo.copy(state.pointer)
    const objetivo = 0.05 + vel * 0.035
    u.uAmp.value += (objetivo - u.uAmp.value) * (objetivo > u.uAmp.value ? 0.12 : 0.03)
  })

  const solido = useMemo(() => deformar(new MeshStandardMaterial({ color: '#26303f', metalness: 0.55, roughness: 0.35 }), u), [])
  const alambre = useMemo(
    () => deformar(new MeshBasicMaterial({ color: ACCENT, wireframe: true, transparent: true, opacity: 0.8 }), u),
    [],
  )

  return (
    <group ref={grupo} position={[ancho ? 2.9 : 0, 0, 0]} scale={ancho ? 1 : 0.62}>
      <group ref={nudo}>
        <Float speed={QUIETO ? 0 : 1.4} rotationIntensity={0.4} floatIntensity={0.8}>
          <mesh material={solido}>
            <torusKnotGeometry args={[1, 0.32, 220, 32, 2, 3]} />
          </mesh>
          <mesh scale={1.012} material={alambre}>
            <torusKnotGeometry args={[1, 0.32, 90, 14, 2, 3]} />
          </mesh>
        </Float>
      </group>
      {FIGURAS.map(f => (
        <Float key={f.tipo} speed={QUIETO ? 0 : f.speed} floatIntensity={f.float}>
          <Figura base={f.pos} centro={grupo} tipo={f.tipo} />
        </Float>
      ))}
    </group>
  )
}

export default function Hero3D() {
  const caja = useRef<HTMLDivElement>(null)
  const visible = useEnVista(caja, '0px')
  return (
    <div ref={caja} style={{ position: 'absolute', inset: 0 }}>
      <Canvas
        eventSource={document.body}
        eventPrefix="client"
        frameloop={QUIETO ? 'demand' : visible ? 'always' : 'never'}
        camera={{ position: [0, 0, 7], fov: 42 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={1.1} />
        <directionalLight position={[3, 4, 5]} intensity={3.2} />
        <pointLight position={[-4, -2, 3]} intensity={30} color={ACCENT} />
        <pointLight position={[4, 2, -2]} intensity={14} color="#6c8bff" />
        <Escena />
      </Canvas>
    </div>
  )
}
