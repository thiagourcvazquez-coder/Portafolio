import { CONTACTO, CV_URL, PERFIL, TEXTOS, whatsapp, type Lang } from '@/lib/data'
import { Flecha } from './Iconos'
import Lineas from './Lineas'

const EMAIL = CONTACTO.email.replace('mailto:', '')

/** Cierre en tinta: la pregunta enorme, el mail como link grande y WhatsApp como acción principal. */
export default function Contacto({ lang }: { lang: Lang }) {
  const t = TEXTOS[lang]
  return (
    <section id="contacto" className="contacto">
      <div className="wrap">
        <p className="label">
          <span>04</span>
          {t.labels.contacto}
        </p>
        <Lineas como="h2" className="contacto-titulo" texto={t.contacto.titulo} />
        <div className="contacto-grid">
          <p className="contacto-sub">{t.contacto.sub}</p>
          <div className="contacto-acciones">
            <a href={whatsapp(t.contacto.mensaje)} target="_blank" rel="noopener noreferrer" className="btn btn-claro">
              {t.contacto.whatsapp}
              <Flecha />
            </a>
            <a href={CONTACTO.email} className="link contacto-mail">{EMAIL}</a>
          </div>
        </div>
        <footer className="pie">
          <span>© {new Date().getFullYear()} {PERFIL.nombre} · {PERFIL.marca}</span>
          <span className="pie-links">
            <a className="link" href={CONTACTO.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="link" href={CONTACTO.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a className="link" href={CV_URL} download>{t.nav.cv}</a>
          </span>
        </footer>
      </div>
    </section>
  )
}
