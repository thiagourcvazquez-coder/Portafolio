import { CONTACTO, CV_URL } from '@/lib/data'

export default function Contacto() {
  return (
    <section id="contacto" className="seccion">
      <h2>Escribime</h2>
      <p className="texto">
        Si tenés algo en mente, contame y lo charlamos. Te respondo yo.
      </p>
      <p className="mail">
        <a href={`mailto:${CONTACTO.email}`}>{CONTACTO.email}</a>
      </p>
      <p className="otros">
        <a href={CONTACTO.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        <a href={CONTACTO.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href={CONTACTO.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href={CONTACTO.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
        <a href={CV_URL} download>CV</a>
      </p>
    </section>
  )
}
