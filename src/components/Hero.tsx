import { PERFIL, CV_URL } from '@/lib/data'
import HeroVisual from './HeroVisual'

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-3d" aria-hidden>
        <HeroVisual />
      </div>
      <div className="hero-copy">
        <h1>
          Sitios web que
          <br />
          trabajan por vos.
        </h1>
        <p className="hero-sub">
          Soy {PERFIL.nombre}, {PERFIL.rol.toLowerCase()} en Salta. {PERFIL.bajada}
        </p>
        <div className="cta">
          <a href="#proyectos" className="btn">Ver proyectos</a>
          <a href={CV_URL} download className="btn btn-ghost">Descargar CV</a>
        </div>
      </div>
    </section>
  )
}
