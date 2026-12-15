import { PERFIL, TEXTOS, whatsapp, type Lang } from '@/lib/data'
import { Flecha } from './Iconos'

/**
 * Dos navegaciones: la barra de arriba, que se queda en el hero, y una píldora fija abajo al centro
 * que aparece recién cuando el hero sale de pantalla (Efectos le pone .on). Sin JS la píldora se ve siempre.
 */
export default function Nav({ lang }: { lang: Lang }) {
  const t = TEXTOS[lang]
  const links = [
    ['#trabajos', t.nav.trabajos],
    ['#sobre', t.nav.sobre],
    ['#servicios', t.nav.servicios],
  ]
  return (
    <>
      <header className="barra wrap">
        <a href="#inicio" className="barra-logo">
          <span className="barra-marca" aria-hidden>TV</span>
          <span>
            {PERFIL.nombre}
            <span className="barra-estudio">{PERFIL.marca}</span>
          </span>
        </a>
        <nav className="barra-links" aria-label={t.nav.secciones}>
          {links.map(([href, texto]) => (
            <a key={href} href={href} className="link">{texto}</a>
          ))}
        </nav>
        <a href={t.nav.otro.href} hrefLang={t.nav.otro.lang} lang={t.nav.otro.lang} aria-label={t.nav.otro.label} className="barra-lang link">
          {t.nav.otro.texto}
        </a>
        <a href={whatsapp(t.contacto.mensaje)} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
          {t.nav.hablemos}
          <Flecha dir="afuera" />
        </a>
      </header>

      <nav className="pildora" aria-label={t.nav.secciones}>
        {links.map(([href, texto], i) => (
          <a key={href} href={href} className={`pildora-link${i === 2 ? ' pildora-extra' : ''}`}>{texto}</a>
        ))}
        <a href={whatsapp(t.contacto.mensaje)} target="_blank" rel="noopener noreferrer" className="pildora-cta">
          {t.nav.hablemos}
        </a>
      </nav>
    </>
  )
}
