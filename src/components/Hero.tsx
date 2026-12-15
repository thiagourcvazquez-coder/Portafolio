import { CONTACTO, CV_URL, PERFIL, TEXTOS, type Lang } from '@/lib/data'
import HeroFoto from './HeroFoto'

export default function Hero({ lang }: { lang: Lang }) {
  const t = TEXTOS[lang]
  return (
    <section id="inicio" className="hero">
      <HeroFoto alt={t.hero.foto} />
      <div className="hero-txt">
        <h1>{PERFIL.nombre}</h1>
        <p className="hero-rol">{t.hero.rol}</p>
        <p className="hero-lugar">
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
            <circle cx="12" cy="9.5" r="2.5" />
          </svg>
          {PERFIL.ciudad}
        </p>
        <p className="hero-intro">{t.hero.intro}</p>
        <div className="cta">
          <a href="#proyectos" className="btn">{t.hero.verProyectos}</a>
          <a href={CV_URL} download className="btn btn-ghost">{t.nav.cv}</a>
        </div>
        <ul className="hero-links">
          <li><a href={CONTACTO.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a href={CONTACTO.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
          <li><a href={CONTACTO.email}>Email</a></li>
        </ul>
      </div>
    </section>
  )
}
