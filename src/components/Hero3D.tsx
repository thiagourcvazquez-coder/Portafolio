'use client'

import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { AdditiveBlending, Color, Quaternion, ShaderMaterial, Vector2, Vector3, type Group, type Mesh, type PointsMaterial } from 'three'
import { punteroFino, sinMovimiento, useEnVista } from '@/lib/movimiento'

const ACCENT = '#7cf5c8'
// este módulo solo carga en el cliente (dynamic ssr:false)
const QUIETO = sinMovimiento()
const FINO = punteroFino()

const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const suave = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}

// simplex 3D (Ashima Arts / Stefan Gustavson, MIT)
const RUIDO = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
  float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);
  vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;
  return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`

const VERTEX = /* glsl */ `
uniform float uTime;
uniform float uAmp;
uniform float uFreq;
uniform float uBulge;
uniform vec3 uDir;
uniform vec3 uHit;
uniform float uPulse;
varying vec3 vPos;
varying float vDisp;
${RUIDO}
void main() {
  vec3 n = normalize(position);
  float d = snoise(n * uFreq + vec3(0., 0., uTime * .22)) * uAmp;
  d += snoise(n * uFreq * 2.4 - vec3(uTime * .15)) * uAmp * .3;
  // el lado que mira al cursor se infla
  d += pow(max(dot(n, uDir), 0.), 5.) * uBulge;
  // onda expansiva desde el punto donde se hizo click
  float dist = distance(n, uHit);
  d += exp(-pow((dist - uPulse * 1.8) * 5., 2.)) * exp(-uPulse * 1.6) * .32;
  vDisp = d;
  vec4 mv = modelViewMatrix * vec4(n * (1. + d), 1.);
  vPos = mv.xyz;
  gl_Position = projectionMatrix * mv;
}`

const FRAGMENT = /* glsl */ `
uniform vec3 uAcc;
uniform float uFade;
uniform float uTime;
varying vec3 vPos;
varying float vDisp;
void main() {
  // normal por derivadas: barata y sigue la deformación del vertex shader
  vec3 N = normalize(cross(dFdx(vPos), dFdy(vPos)));
  vec3 V = normalize(-vPos);
  vec3 L = normalize(vec3(.4, .8, .6));
  float fres = pow(1. - max(dot(N, V), 0.), 2.4);
  float dif = max(dot(N, L), 0.);
  float spec = pow(max(dot(reflect(-L, N), V), 0.), 48.);
  vec3 col = vec3(.045, .052, .062) + dif * vec3(.11, .125, .14) + spec * .55;
  // curvas de nivel según la altura del relieve
  float f = fract(vDisp * 16. - uTime * .04);
  float linea = smoothstep(.06, 0., abs(f - .5) - .42);
  col += uAcc * linea * (.18 + fres * .5);
  col += uAcc * fres * .95;
  col += uAcc * smoothstep(.12, .4, vDisp) * .35;
  gl_FragColor = vec4(col * uFade, 1.);
}`

// una sola escena hero por página: uniforms y estado compartido a nivel módulo
const U = {
  uTime: { value: 0 },
  uAmp: { value: 0.16 },
  uFreq: { value: 1.3 },
  uBulge: { value: 0 },
  uDir: { value: new Vector3(0, 0, 1) },
  uHit: { value: new Vector3(0, 0, 1) },
  uPulse: { value: 9 },
  uAcc: { value: new Color(ACCENT) },
  uFade: { value: 1 },
}
const previo = new Vector2()
const dirMundo = new Vector3()
const qInv = new Quaternion()
let pulsoActivo = false

function Blob({ detalle }: { detalle: number }) {
  const ref = useRef<Mesh>(null)
  const material = useMemo(() => new ShaderMaterial({ vertexShader: VERTEX, fragmentShader: FRAGMENT, uniforms: U }), [])

  const tocar = (e: ThreeEvent<PointerEvent>) => {
    const m = ref.current
    if (!m || QUIETO) return
    e.stopPropagation()
    U.uHit.value.copy(m.worldToLocal(e.point.clone()).normalize())
    U.uPulse.value = 0
    pulsoActivo = true
  }

  useFrame((state, dt) => {
    const m = ref.current
    if (!m || QUIETO) return
    const u = U
    u.uTime.value += dt
    if (pulsoActivo) {
      u.uPulse.value += dt
      if (u.uPulse.value > 4) pulsoActivo = false
    }
    // dirección del cursor en el espacio local del blob
    const p = FINO ? state.pointer : { x: 0, y: 0 }
    dirMundo.set(p.x * 1.4, p.y, 0.9).normalize()
    m.getWorldQuaternion(qInv).invert()
    u.uDir.value.copy(dirMundo.applyQuaternion(qInv))
    // cuanto más rápido se mueve el cursor, más se infla (y vuelve solo)
    const vel = FINO ? Math.min(previo.distanceTo(state.pointer) / Math.max(dt, 0.001), 5) : 0
    previo.copy(state.pointer)
    const objetivo = FINO ? 0.06 + vel * 0.05 : 0
    u.uBulge.value += (objetivo - u.uBulge.value) * (objetivo > u.uBulge.value ? 0.15 : 0.04)
  })

  return (
    <mesh
      ref={ref}
      material={material}
      onPointerDown={tocar}
      onPointerOver={() => document.documentElement.classList.add('cursor-blob')}
      onPointerOut={() => document.documentElement.classList.remove('cursor-blob')}
    >
      <icosahedronGeometry args={[1, detalle]} />
    </mesh>
  )
}

const N = 1400

function Polvo() {
  const posiciones = useMemo(() => {
    const a = new Float32Array(N * 3)
    for (let i = 0; i < N; i++) {
      // distribución de Fibonacci con radio variable: determinística, sin saltos entre renders
      const y = 1 - (i / (N - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const t = i * 2.399963
      const radio = 1.7 + Math.abs(Math.sin(i * 12.9898) * 43758.5453 % 1) * 1.6
      a.set([Math.cos(t) * r * radio, y * radio, Math.sin(t) * r * radio], i * 3)
    }
    return a
  }, [])
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[posiciones, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={ACCENT}
        size={0.022}
        sizeAttenuation
        transparent
        opacity={0.5}
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </points>
  )
}

/**
 * La escena vive en un canvas sticky detrás del hero y del manifiesto: con el scroll el blob
 * viaja al centro, crece, se vuelve más rugoso y se apaga detrás del texto; el polvo se expande.
 */
function Escena() {
  const grupo = useRef<Group>(null)
  const giro = useRef<Group>(null)
  const polvo = useRef<Group>(null)
  const size = useThree(s => s.size)
  const ancho = size.width > 860
  const detalle = ancho ? 48 : 24
  const contenedor = useRef<HTMLElement | null>(null)

  useFrame((state, dt) => {
    const g = grupo.current
    const k = giro.current
    const d = polvo.current
    if (!g || !k || !d) return

    // progreso de scroll a lo largo de .escena (hero + manifiesto)
    contenedor.current ??= document.querySelector<HTMLElement>('.escena')
    let s = 0
    const c = contenedor.current
    if (c && !QUIETO) {
      const r = c.getBoundingClientRect()
      s = clamp01(-r.top / Math.max(1, r.height - innerHeight))
    }
    const a = suave(0, 0.42, s)
    const fin = suave(0.82, 1, s)

    const p = FINO && !QUIETO ? state.pointer : { x: 0, y: 0 }
    const baseX = ancho ? 2.5 : 0
    const baseY = ancho ? 0 : 0.95
    const escBase = ancho ? 1.3 : 0.95
    const tx = baseX * (1 - a) + p.x * 0.35
    const ty = baseY * (1 - a) + p.y * 0.25
    const esc = escBase * (1 + a * 0.75 + fin * 0.6)
    const k1 = QUIETO ? 1 : 0.06
    g.position.x += (tx - g.position.x) * k1
    g.position.y += (ty - g.position.y) * k1
    g.scale.setScalar(g.scale.x + (esc - g.scale.x) * (QUIETO ? 1 : 0.08))

    if (!QUIETO) {
      k.rotation.y += dt * (0.12 + a * 0.25)
      k.rotation.x += (-p.y * 0.45 + a * 0.6 - k.rotation.x) * 0.05
      k.rotation.z += (p.x * 0.3 - k.rotation.z) * 0.05
      d.rotation.y -= dt * (0.03 + a * 0.08)
      d.rotation.x += dt * 0.01
    }

    const u = U
    u.uAmp.value = 0.16 + a * 0.22
    u.uFreq.value = 1.3 + a * 1.1
    // detrás del texto del manifiesto el blob se apaga para no competir con la lectura
    u.uFade.value = (1 - a * 0.68) * (1 - fin)
    d.scale.setScalar(1 + a * 1.4 + fin * 0.8)
    const pm = (d.children[0] as unknown as { material: PointsMaterial }).material
    pm.opacity = 0.5 * (1 - a * 0.4) * (1 - fin)
  })

  return (
    <group ref={grupo} position={[ancho ? 2.5 : 0, ancho ? 0 : 0.95, 0]} scale={ancho ? 1.3 : 0.95}>
      <group ref={giro}>
        <Blob detalle={detalle} />
      </group>
      <group ref={polvo}>
        <Polvo />
      </group>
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
        dpr={[1, 1.6]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <Escena />
      </Canvas>
    </div>
  )
}
