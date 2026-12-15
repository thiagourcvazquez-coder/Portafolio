import { PROYECTOS, TEXTOS, type Lang } from '@/lib/data'
import Encabezado from './Encabezado'
import { Flecha } from './Iconos'
import VistaFlotante from './VistaFlotante'

/**
 * Lista grande de títulos. Con puntero fino la captura aparece flotando y sigue al cursor
 * (VistaFlotante); en pantallas táctiles cada fila muestra su captura arriba, como tarjeta simple.
 */
export default function Proyectos({ lang }: { lang: Lang }) {
  const t = TEXTOS[lang]
  return (
    <section id="proyectos" className="seccion">
      <div className="wrap">
        <Encabezado n={1} label={t.labels.proyectos} titulo={t.proyectos.titulo} />

        <ol className="lista-proyectos" data-vista>
          {PROYECTOS.map((p, i) => {
            const tx = p[lang]
            const host = p.url ? new URL(p.url).host.replace(/^www\./, '') : null
            const contenido = (
              <>
                <img className="fila-captura" src={p.captura ?? p.logo} alt="" loading="lazy" width={1440} height={900} />
                <span className="fila-n">{String(i + 1).padStart(2, '0')}</span>
                <span className="fila-titulo">
                  <span className="fila-nombre">{p.nombre}</span>
                  <span className="fila-resumen">{tx.resumen}</span>
                  <span className="fila-puntos">
                    {tx.puntos.map(x => <span key={x}>{x}</span>)}
                  </span>
                </span>
                <span className="fila-meta">
                  <span>{tx.tipo}</span>
                  <span>{p.stack.slice(0, 4).join(' / ')}</span>
                </span>
                <span className="fila-anio">
                  {p.anio}
                  {host ? <Flecha dir="afuera" /> : null}
                  {host ? <span className="sr-only">{`${t.proyectos.verSitio}: ${host}`}</span> : null}
                </span>
              </>
            )
            return (
              <li key={p.id} id={p.id} className="fila" data-vista-i={i}>
                {p.url ? (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="fila-in">
                    {contenido}
                  </a>
                ) : (
                  <div className="fila-in">{contenido}</div>
                )}
              </li>
            )
          })}
        </ol>
      </div>

      <VistaFlotante imagenes={PROYECTOS.map(p => p.captura ?? p.logo)} />
    </section>
  )
}
