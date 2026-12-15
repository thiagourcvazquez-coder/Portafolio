import { CONTACTO, CV_URL, PERFIL, TEXTOS, whatsapp, type Lang } from '@/lib/data'
import { Flecha } from './Iconos'
import Lineas from './Lineas'

const EMAIL = CONTACTO.email.replace('mailto:', '')

/** Cierre en rojo poncho: la pregunta enorme, WhatsApp como acción principal y el mail grande. Pie en carbón. */
export default function Contacto({ lang }: { lang: Lang }) {
  const t = TEXTOS[lang]
  return (
    <section id="contacto" className="contacto">
      <div className="wrap">
        <p className="label"><span>04</span>{t.contacto.label}</p>
        <Lineas como="h2" className="contacto-titulo" texto={t.contacto.titulo} />
        <div className="contacto-grid">
          <p className="contacto-sub">{t.contacto.sub}</p>
          <div className="contacto-acciones">
            <a href={whatsapp(t.contacto.mensaje)} target="_blank" rel="noopener noreferrer" className="btn btn-claro">
              {t.contacto.whatsapp}
              <Flecha />
            </a>
            <p className="contacto-mail">
              <span>{t.contacto.mail}</span>
              <a href={CONTACTO.email} className="link link-fijo">{EMAIL}</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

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
        </span>
      </div>
    </footer>
  )
}
