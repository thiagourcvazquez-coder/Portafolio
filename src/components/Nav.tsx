import { PERFIL, CONTACTO, CV_URL } from '@/lib/data'

export default function Nav() {
  return (
    <header className="nav">
      <a href="#inicio" className="nav-logo">
        <span className="nav-dot" />
        {PERFIL.nombre}
      </a>
      <nav className="nav-links" aria-label="Secciones">
        <a href="#proyectos">Proyectos</a>
        <a href="#sobre">Sobre mí</a>
        <a href="#servicios">Servicios</a>
        <a href="#contacto">Contacto</a>
      </nav>
      <a href={CV_URL} download className="btn btn-ghost btn-sm nav-cv">
        Descargar CV
      </a>
      <a href={CONTACTO.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
        Hablemos
      </a>
    </header>
  )
}
