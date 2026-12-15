import { CONTACTO, CV_URL, PERFIL, TEXTOS, whatsapp, type Lang } from '@/lib/data'
import { Flecha } from './Iconos'

const EMAIL = CONTACTO.email.replace('mailto:', '')

/** Cierre: la pregunta, WhatsApp como acción principal, el mail y el pie. */
export default function Contacto({ lang }: { lang: Lang }) {
  const t = TEXTOS[lang]
  return (
    <section id="contacto" className="seccion contacto">
      <div className="wrap">
        <p className="rotulo">{t.contacto.label}</p>
        <h2 className="contacto-titulo">{t.contacto.titulo}</h2>
        <div className="contacto-grid">
          <p className="contacto-sub">{t.contacto.sub}</p>
          <div className="contacto-acciones">
            <a href={whatsapp(t.contacto.mensaje)} target="_blank" rel="noopener noreferrer" className="btn btn-acento">
              {t.contacto.whatsapp}
              <Flecha />
            </a>
            <p className="contacto-mail">
              <span>{t.contacto.mail}</span>
              <a href={CONTACTO.email} className="link">{EMAIL}</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Pie: una línea, fuera del main. */
export function Pie({ lang }: { lang: Lang }) {
  const t = TEXTOS[lang]
  return (
    <footer className="pie">
      <div className="wrap pie-in">
        <span>© {new Date().getFullYear()} {PERFIL.nombre} · {PERFIL.marca}. {t.contacto.hecho}</span>
        <span className="pie-links">
          <a className="link" href={CONTACTO.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="link" href={CONTACTO.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a className="link" href={CV_URL} download>{t.nav.cv}</a>
          <a className="link" href="#inicio">{t.contacto.arriba}</a>
        </span>
      </div>
    </footer>
  )
}
