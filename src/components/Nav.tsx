import { PERFIL, TEXTOS, whatsapp, type Lang } from '@/lib/data'
import { Flecha } from './Iconos'

/** el switch ES | EN: cada idioma tiene su ruta (/ y /en) y el activo queda marcado */
const IDIOMAS = [
  { lang: 'es', texto: 'ES', href: '/', label: 'Español' },
  { lang: 'en', texto: 'EN', href: '/en', label: 'English' },
] as const

/** Barra fija y quieta: nombre, secciones, switch de idioma y WhatsApp. En celular quedan marca, idioma y WhatsApp. */
export default function Nav({ lang }: { lang: Lang }) {
  const t = TEXTOS[lang]
  const links = [
    ['#trabajos', t.nav.trabajos],
    ['#sobre', t.nav.sobre],
    ['#servicios', t.nav.servicios],
  ]
  return (
    <header className="barra">
      <div className="wrap barra-in">
        <a href="#inicio" className="barra-logo">
          <span className="barra-marca" aria-hidden>TV</span>
          <span className="barra-nombre">{PERFIL.nombre}</span>
        </a>
        <nav className="barra-links" aria-label={t.nav.secciones}>
          {links.map(([href, texto]) => (
            <a key={href} href={href} className="link">{texto}</a>
          ))}
        </nav>
        <div className="barra-der">
          <nav className="idioma" aria-label={t.nav.idioma}>
            {IDIOMAS.map(i => (
              <a
                key={i.lang}
                href={i.href}
                hrefLang={i.lang}
                lang={i.lang}
                aria-label={i.label}
                aria-current={i.lang === lang ? 'page' : undefined}
                className={i.lang === lang ? 'on' : undefined}
              >
                {i.texto}
              </a>
            ))}
          </nav>
          <a href={whatsapp(t.contacto.mensaje)} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
            {t.nav.hablemos}
            <Flecha dir="afuera" />
          </a>
        </div>
      </div>
    </header>
  )
}
