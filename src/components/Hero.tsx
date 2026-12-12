import { CV_URL, TEXTOS, type Lang } from '@/lib/data'
import HeroVisual from './HeroVisual'

export default function Hero({ lang }: { lang: Lang }) {
  const t = TEXTOS[lang]
  return (
    <section id="inicio" className="hero">
      <div className="hero-3d" aria-hidden>
        <HeroVisual />
      </div>
      <div className="hero-copy">
        <h1>
          {t.hero.titulo[0]}
          <br />
          {t.hero.titulo[1]}
        </h1>
        <p className="hero-sub">{t.hero.sub}</p>
        <div className="cta">
          <a href="#proyectos" className="btn">{t.hero.verProyectos}</a>
          <a href={CV_URL} download className="btn btn-ghost">{t.nav.cv}</a>
        </div>
      </div>
    </section>
  )
}
