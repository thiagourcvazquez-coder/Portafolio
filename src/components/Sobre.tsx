import { PERFIL, TEXTOS, type Lang } from '@/lib/data'
import Reveal from './Reveal'

export default function Sobre({ lang }: { lang: Lang }) {
  const t = TEXTOS[lang].sobre
  return (
    <section id="sobre" className="seccion">
      <Reveal className="sobre">
        <div className="sobre-top">
          <img className="sobre-foto" src="/thiago.jpeg" alt={PERFIL.nombre} width={168} height={168} loading="lazy" />
          <h2>{t.titulo}</h2>
        </div>
        <div className="sobre-txt">
          {t.parrafos.map(p => <p key={p}>{p}</p>)}
        </div>
      </Reveal>
    </section>
  )
}
