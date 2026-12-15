import { CONTACTO, CV_URL, PERFIL, TEXTOS, whatsapp, type Lang } from '@/lib/data'
import { Flecha } from './Iconos'

const EMAIL = CONTACTO.email.replace('mailto:', '')

/**
 * Cierre en naranja señal, debajo de la hoja: la pregunta enorme, WhatsApp como acción principal,
 * el mail grande y el pie. En pantallas altas queda pegado abajo y la hoja lo destapa al terminar.
 */
export default function Contacto({ lang }: { lang: Lang }) {
  const t = TEXTOS[lang]
  return (
    <div className="cierre">
      <section id="contacto" className="contacto wrap">
        <p className="rotulo"><span>(04)</span>{t.contacto.label}</p>
        <h2 className="contacto-titulo">{t.contacto.titulo}</h2>
        <div className="contacto-grid">
          <p className="contacto-sub">{t.contacto.sub}</p>
          <div className="contacto-acciones">
            <a href={whatsapp(t.contacto.mensaje)} target="_blank" rel="noopener noreferrer" className="btn btn-tinta">
              {t.contacto.whatsapp}
              <Flecha />
            </a>
            <p className="contacto-mail">
              <span>{t.contacto.mail}</span>
              <a href={CONTACTO.email} className="link link-fijo">{EMAIL}</a>
            </p>
          </div>
        </div>
      </section>

      <footer className="pie wrap">
        <span>© {new Date().getFullYear()} {PERFIL.nombre} · {PERFIL.marca}. {t.contacto.hecho}</span>
        <span className="pie-links">
          <a className="link" href={CONTACTO.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="link" href={CONTACTO.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a className="link" href={CV_URL} download>{t.nav.cv}</a>
          <a className="link" href="#inicio">{t.contacto.arriba}</a>
        </span>
      </footer>
    </div>
  )
}
