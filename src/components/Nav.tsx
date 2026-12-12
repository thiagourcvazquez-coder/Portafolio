import { PERFIL, CV_URL, TEXTOS, whatsapp, type Lang } from '@/lib/data'

export default function Nav({ lang }: { lang: Lang }) {
  const t = TEXTOS[lang]
  return (
    <header className="nav">
      <a href="#inicio" className="nav-logo">
        <span className="nav-dot" />
        {PERFIL.nombre}
      </a>
      <nav className="nav-links" aria-label={t.nav.secciones}>
        <a href="#proyectos">{t.nav.proyectos}</a>
        <a href="#sobre">{t.nav.sobre}</a>
        <a href="#servicios">{t.nav.servicios}</a>
        <a href="#contacto">{t.nav.contacto}</a>
      </nav>
      <a href={t.nav.otro.href} hrefLang={t.nav.otro.lang} lang={t.nav.otro.lang} aria-label={t.nav.otro.label} className="nav-lang">
        {t.nav.otro.texto}
      </a>
      <a href={CV_URL} download className="btn btn-ghost btn-sm nav-cv">
        {t.nav.cv}
      </a>
      <a href={whatsapp(t.contacto.mensaje)} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
        {t.nav.hablemos}
      </a>
    </header>
  )
}
