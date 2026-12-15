'use client'

import dynamic from 'next/dynamic'

const Contacto3D = dynamic(() => import('./Contacto3D'), { ssr: false })

export default function ContactoVisual() {
  return <Contacto3D />
}
