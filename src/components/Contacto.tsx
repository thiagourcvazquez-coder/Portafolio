import { CONTACTO, PERFIL, CV_URL } from '@/lib/data'
import Reveal from './Reveal'

export default function Contacto() {
  return (
    <section id="contacto" className="seccion contacto">
      <Reveal>
        <h2>¿Tenés un proyecto en mente?</h2>
        <p className="contacto-sub">
          Contame qué necesitás y te respondo con una propuesta. Trabajo con clientes de {PERFIL.ciudad} y de todo el país.
        </p>
        <div className="cta">
          <a href={CONTACTO.whatsapp} target="_blank" rel="noopener noreferrer" className="btn">Escribime por WhatsApp</a>
          <a href={CV_URL} download className="btn btn-ghost">Descargar CV</a>
        </div>
        <ul className="contacto-links">
          <li><a href={CONTACTO.email}>thiagovazquezalm@gmail.com</a></li>
          <li><a href={CONTACTO.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
          <li><a href={CONTACTO.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
        </ul>
      </Reveal>
    </section>
  )
}
