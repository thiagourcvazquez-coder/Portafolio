'use client'

import dynamic from 'next/dynamic'

// el marco 3D es solo decoración: carga en el cliente y la foto se ve aunque no llegue
const Orbita3D = dynamic(() => import('./Orbita3D'), { ssr: false })

/** Foto del hero: se inclina hacia el cursor (data-tilt, ver Efectos) y la rodea una órbita 3D sutil. */
export default function HeroFoto({ alt }: { alt: string }) {
  return (
    <div className="hero-foto" data-tilt="9">
      <div className="hero-orbita" aria-hidden>
        <Orbita3D />
      </div>
      <div className="hero-foto-marco">
        <img src="/thiago.jpeg" alt={alt} width={254} height={254} fetchPriority="high" />
        <span className="brillo" aria-hidden />
      </div>
    </div>
  )
}
