'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Float, Lightformer, RoundedBox, useTexture } from '@react-three/drei'
import { Suspense, useEffect, useLayoutEffect, useMemo, useRef, type ReactNode, type RefObject } from 'react'
import * as THREE from 'three'

/** Lo que el DOM le pasa a la escena sin re-render: puntero en -1..1 y cuánto se scrolleó el hero (0..1). */
export type Estado = { px: number; py: number; scroll: number }

type Props = {
  capturas: string[]
  mobiles: string[]
  indice: number
  onPantalla: () => void
  estado: RefObject<Estado>
  quieto: boolean
  activo: boolean
  onListo: () => void
}

const { damp } = THREE.MathUtils

const ALUMINIO = { color: '#c3c8cb', metalness: 0.55, roughness: 0.32 }
const GRAFITO = { color: '#1c2023', metalness: 0.35, roughness: 0.45 }

/** Proporción de la pantalla de la compu: la misma de las capturas (1440x900). */
const PANTALLA: [number, number] = [2.96, 1.85]
/** igual a las capturas mobile (390x844) */
const FONO: [number, number] = [0.82, 1.775]

/** Las capturas como texturas: la de escritorio para la compu y la mobile real para el celular. */
function useCapturas(compu: string[], fono: string[]) {
  const base = useTexture([...compu, ...fono])
  return useMemo(() => {
    const listas = base.map(t => {
      const c = t.clone()
      c.colorSpace = THREE.SRGBColorSpace
      c.anisotropy = 8
      c.needsUpdate = true
      return c
    })
    return { compu: listas.slice(0, compu.length), fono: listas.slice(compu.length) }
  }, [base, compu.length])
}

function Pantalla({ tex, size, z, onPantalla }: { tex: THREE.Texture; size: [number, number]; z: number; onPantalla?: () => void }) {
  return (
    <mesh
      position-z={z}
      onClick={onPantalla && (e => (e.stopPropagation(), onPantalla()))}
      onPointerOver={onPantalla && (() => (document.body.style.cursor = 'pointer'))}
      onPointerOut={onPantalla && (() => (document.body.style.cursor = ''))}
    >
      <planeGeometry args={size} />
      <meshBasicMaterial map={tex} toneMapped={false} />
    </mesh>
  )
}

/** Notebook low-poly: base con teclado y trackpad, tapa con bisagra atrás. La tapa se abre al cargar y se entorna al bajar. */
function Compu({ tex, onPantalla, estado, quieto }: { tex: THREE.Texture; onPantalla: () => void; estado: RefObject<Estado>; quieto: boolean }) {
  const tapa = useRef<THREE.Group>(null)
  useFrame((_, dt) => {
    if (!tapa.current) return
    const meta = -0.26 + estado.current.scroll * 0.95
    tapa.current.rotation.x = quieto ? meta : damp(tapa.current.rotation.x, meta, 3.2, dt)
  })
  return (
    <group>
      <RoundedBox args={[3.2, 0.1, 2.2]} radius={0.045} smoothness={3} position-y={0.05}>
        <meshStandardMaterial {...ALUMINIO} />
      </RoundedBox>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.101, -0.32]}>
        <planeGeometry args={[2.78, 0.98]} />
        <meshStandardMaterial color="#2b3033" roughness={0.85} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.101, 0.62]}>
        <planeGeometry args={[1.05, 0.62]} />
        <meshStandardMaterial color="#b4b9bc" metalness={0.4} roughness={0.5} />
      </mesh>

      <group ref={tapa} position={[0, 0.1, -1.08]} rotation-x={quieto ? -0.26 : 1.45}>
        <RoundedBox args={[3.2, 2.08, 0.07]} radius={0.04} smoothness={3} position={[0, 1.04, -0.035]}>
          <meshStandardMaterial {...ALUMINIO} />
        </RoundedBox>
        <mesh position={[0, 1.04, 0.001]}>
          <planeGeometry args={[3.1, 1.98]} />
          <meshStandardMaterial color="#0d0f10" roughness={0.3} />
        </mesh>
        <group position-y={1.07}>
          <Pantalla tex={tex} size={PANTALLA} z={0.003} onPantalla={onPantalla} />
        </group>
      </group>
    </group>
  )
}

function Celular({ tex }: { tex: THREE.Texture }) {
  return (
    <group>
      <RoundedBox args={[0.94, 1.9, 0.08]} radius={0.04} smoothness={4}>
        <meshStandardMaterial {...GRAFITO} />
      </RoundedBox>
      <Pantalla tex={tex} size={FONO} z={0.041} />
    </group>
  )
}

/** Tres piezas chicas que flotan alrededor y se van más lejos con el puntero que los equipos (paralaje). */
function Piezas({ estado, quieto }: { estado: RefObject<Estado>; quieto: boolean }) {
  const grupo = useRef<THREE.Group>(null)
  useFrame((_, dt) => {
    const g = grupo.current
    if (!g || quieto) return
    const { px, py } = estado.current
    g.position.x = damp(g.position.x, px * 0.35, 2.5, dt)
    g.position.y = damp(g.position.y, -py * 0.2, 2.5, dt)
  })
  const vel = quieto ? 0 : 1.4
  return (
    <group ref={grupo}>
      <Float speed={vel} rotationIntensity={quieto ? 0 : 1.2} floatIntensity={quieto ? 0 : 0.8}>
        <mesh position={[-2.1, 2.3, -0.6]}>
          <icosahedronGeometry args={[0.26, 0]} />
          <meshStandardMaterial color="#2443e0" roughness={0.4} flatShading />
        </mesh>
      </Float>
      <Float speed={vel * 0.8} rotationIntensity={quieto ? 0 : 1} floatIntensity={quieto ? 0 : 0.6}>
        <mesh position={[2.2, 2.4, -1]} rotation={[0.6, 0.3, 0]}>
          <torusGeometry args={[0.2, 0.075, 10, 28]} />
          <meshStandardMaterial color="#141819" roughness={0.35} metalness={0.2} />
        </mesh>
      </Float>
      <Float speed={vel * 1.1} rotationIntensity={quieto ? 0 : 0.8} floatIntensity={quieto ? 0 : 0.7}>
        <RoundedBox args={[0.3, 0.3, 0.3]} radius={0.06} position={[-2.1, 1.35, 1.05]} rotation={[0.4, 0.5, 0]}>
          <meshStandardMaterial color="#f4f5f4" roughness={0.5} />
        </RoundedBox>
      </Float>
    </group>
  )
}

/** Gira los equipos hacia el puntero, los mece solos si no hay mouse y los aleja al bajar. */
function Rig({ estado, quieto, children }: { estado: RefObject<Estado>; quieto: boolean; children: ReactNode }) {
  const g = useRef<THREE.Group>(null)
  useFrame((st, dt) => {
    if (!g.current) return
    const { px, py, scroll } = estado.current
    const meceo = quieto ? 0 : Math.sin(st.clock.elapsedTime * 0.45) * 0.06
    const ry = -0.38 + px * 0.24 + meceo + scroll * 0.5
    const rx = py * 0.08
    const y = scroll * 0.5
    if (quieto) {
      g.current.rotation.set(rx, ry, 0)
      g.current.position.y = y
      return
    }
    g.current.rotation.y = damp(g.current.rotation.y, ry, 3, dt)
    g.current.rotation.x = damp(g.current.rotation.x, rx, 3, dt)
    g.current.position.y = damp(g.current.position.y, y, 4, dt)
  })
  return (
    <group ref={g} rotation-y={-0.38}>
      {children}
    </group>
  )
}

/** centro y medio tamaño de todo lo que se ve (equipos, piezas y lo que gira con el puntero), en unidades de escena */
const CENTRO = new THREE.Vector3(0.1, 1.3, 0)
const MEDIO = { ancho: 2.85, alto: 1.75, frente: 1.5 }
const DIRECCION = new THREE.Vector3(0, 0.3, 1).normalize()

/**
 * Encuadre: aleja la cámara lo justo para que todo entre a lo ancho y a lo alto, sea cual sea la
 * proporción del canvas (en escritorio es más ancho, en celular casi cuadrado). Nada queda recortado.
 */
function Camara() {
  const camera = useThree(s => s.camera) as THREE.PerspectiveCamera
  const ancho = useThree(s => s.size.width)
  const alto = useThree(s => s.size.height)
  useLayoutEffect(() => {
    const t = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
    const aspecto = ancho / Math.max(1, alto)
    const d = Math.max(MEDIO.alto / t, MEDIO.ancho / (t * aspecto)) + MEDIO.frente
    camera.position.copy(CENTRO).addScaledVector(DIRECCION, d)
    camera.lookAt(CENTRO)
    camera.updateProjectionMatrix()
  }, [camera, ancho, alto])
  return null
}

function Listo({ onListo }: { onListo: () => void }) {
  useEffect(() => onListo(), [onListo])
  return null
}

function Equipos({ capturas, mobiles, indice, onPantalla, estado, quieto, onListo }: Omit<Props, 'activo'>) {
  const tex = useCapturas(capturas, mobiles)
  return (
    <>
      <Rig estado={estado} quieto={quieto}>
        <Compu tex={tex.compu[indice]} onPantalla={onPantalla} estado={estado} quieto={quieto} />
        <group position={[2.3, 0.95, 1.35]} rotation={[-0.04, -0.42, 0.02]}>
          <Celular tex={tex.fono[indice]} />
        </group>
        <Piezas estado={estado} quieto={quieto} />
      </Rig>
      <Listo onListo={onListo} />
    </>
  )
}

/**
 * La escena del hero: una notebook y un celular hechos con geometría propia (sin modelos que bajar),
 * con las capturas reales en pantalla. Luz de estudio armada con Lightformers (nada se pide a un CDN),
 * sombra de contacto y dpr tope 1.75. Fuera de pantalla o con reduced-motion deja de animar.
 */
export default function Escena(p: Props) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={p.activo && !p.quieto ? 'always' : 'demand'}
      camera={{ position: [0, 3.5, 10], fov: 30 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'default' }}
      fallback={null}
    >
      <Camara />
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 6, 4]} intensity={1.4} />
      <Suspense fallback={null}>
        <Equipos {...p} />
        <Environment resolution={256} frames={1}>
          <color attach="background" args={['#dde2e0']} />
          <Lightformer intensity={2.2} position={[0, 5, 2]} rotation-x={Math.PI / 2} scale={[10, 3, 1]} />
          <Lightformer intensity={1.2} position={[-5, 1.5, 1]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} />
          <Lightformer intensity={0.8} position={[5, 1.5, -1]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} />
        </Environment>
      </Suspense>
      <ContactShadows position={[0.2, -0.01, 0.2]} scale={8} far={1.1} blur={2.4} opacity={0.32} resolution={512} color="#16202a" />
    </Canvas>
  )
}
