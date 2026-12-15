import { PERFIL, TEXTOS, whatsapp, type Lang } from '@/lib/data'
import { Flecha } from './Iconos'

/** Texto que rueda al pasar el mouse: la copia de abajo es una sombra del mismo texto (no se lee dos veces). */
function Rueda({ children }: { children: string }) {
  return (
    <span className="rueda">
      <span>{children}</span>
    </span>
  )
}

export default function Nav({ lang }: { lang: Lang }) {
  const t = TEXTOS[lang]
  const [nombre, apellido] = PERFIL.nombre.split(' ')
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <a href="#inicio" className="nav-logo">
          <span className="nav-inicial" aria-hidden>T</span>
          <span>
            {nombre} <span className="nav-apellido">{apellido}</span>
          </span>
        </a>
        <nav className="nav-links" aria-label={t.nav.secciones}>
          <a href="#trabajos"><Rueda>{t.nav.trabajos}</Rueda></a>
          <a href="#sobre"><Rueda>{t.nav.sobre}</Rueda></a>
          <a href="#servicios"><Rueda>{t.nav.servicios}</Rueda></a>
        </nav>
        <a href={t.nav.otro.href} hrefLang={t.nav.otro.lang} lang={t.nav.otro.lang} aria-label={t.nav.otro.label} className="nav-lang">
          <Rueda>{t.nav.otro.texto}</Rueda>
        </a>
        <a href={whatsapp(t.contacto.mensaje)} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
          {t.nav.hablemos}
          <Flecha dir="afuera" />
        </a>
      </div>
    </header>
  )
}
