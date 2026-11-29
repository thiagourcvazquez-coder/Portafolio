import { CV_URL } from '@/lib/data'

export default function Nav() {
  return (
    <header className="nav">
      <a href="#inicio" className="nav-nombre">Thiago Vázquez</a>
      <nav>
        <a href="#trabajos">Trabajos</a>
        <a href="#sobre-mi">Sobre mí</a>
        <a href="#contacto">Contacto</a>
        <a href={CV_URL} download>CV</a>
      </nav>
    </header>
  )
}
