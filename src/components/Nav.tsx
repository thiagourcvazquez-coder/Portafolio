import { PERFIL, TEXTOS, whatsapp, type Lang } from '@/lib/data'
import { Flecha } from './Iconos'

export default function Nav({ lang }: { lang: Lang }) {
  const t = TEXTOS[lang]
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <a href="#inicio" className="nav-logo">
          {PERFIL.nombre}
          <span className="nav-punto" aria-hidden />
        </a>
        <nav className="nav-links" aria-label={t.nav.secciones}>
          <a className="link" href="#proyectos">{t.nav.proyectos}</a>
          <a className="link" href="#sobre">{t.nav.sobre}</a>
          <a className="link" href="#servicios">{t.nav.servicios}</a>
        </nav>
        <a href={t.nav.otro.href} hrefLang={t.nav.otro.lang} lang={t.nav.otro.lang} aria-label={t.nav.otro.label} className="link nav-lang">
          {t.nav.otro.texto}
        </a>
        <a href={whatsapp(t.contacto.mensaje)} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
          {t.nav.hablemos}
          <Flecha dir="afuera" />
        </a>
      </div>
    </header>
  )
}
