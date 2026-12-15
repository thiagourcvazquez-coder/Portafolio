import { CONTACTO, CV_URL, TEXTOS, whatsapp, type Lang } from '@/lib/data'
import ContactoVisual from './ContactoVisual'
import Reveal from './Reveal'
import TituloMascara from './TituloMascara'

export default function Contacto({ lang }: { lang: Lang }) {
  const t = TEXTOS[lang]
  return (
    <section id="contacto" className="seccion contacto">
      <div className="contacto-3d" aria-hidden>
        <ContactoVisual />
      </div>
      <Reveal className="contacto-copy">
        <TituloMascara>{t.contacto.titulo}</TituloMascara>
        <p className="contacto-sub">{t.contacto.sub}</p>
        <div className="cta">
          <a href={whatsapp(t.contacto.mensaje)} target="_blank" rel="noopener noreferrer" className="btn">{t.contacto.whatsapp}</a>
          <a href={CV_URL} download className="btn btn-ghost">{t.nav.cv}</a>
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
