import { PROYECTOS, TEXTOS, type Lang } from '@/lib/data'
import Carrusel from './Carrusel'

/** Trabajos: título con aire y el carrusel 3D a todo el ancho; el sitio del centro cuenta qué resolví. */
export default function Trabajos({ lang }: { lang: Lang }) {
  const t = TEXTOS[lang]
  const items = PROYECTOS.map(p => ({
    id: p.id,
    nombre: p.nombre,
    tipo: p[lang].tipo,
    resumen: p[lang].resumen,
    stack: p.stack.join(' · '),
    url: p.url,
    host: new URL(p.url).host.replace(/^www\./, ''),
    captura: p.captura,
  }))
  return (
    <section id="trabajos" className="seccion trabajos">
      <header className="wrap cabeza">
        <p className="rotulo">{t.trabajos.label}</p>
        <h2 className="titulo-sec">{t.trabajos.titulo}</h2>
        <p className="cabeza-sub">{t.trabajos.sub}</p>
      </header>
      <Carrusel
        items={items}
        textos={{
          resolvi: t.trabajos.resolvi,
          anterior: t.trabajos.anterior,
          siguiente: t.trabajos.siguiente,
          verSitio: t.trabajos.verSitio,
          carrusel: t.trabajos.carrusel,
          de: t.trabajos.de,
          con: t.trabajos.con,
        }}
      />
    </section>
  )
}
