import { STACK, TEXTOS, type Lang } from '@/lib/data'
import Reveal from './Reveal'
import TituloMascara from './TituloMascara'

export default function Sobre({ lang }: { lang: Lang }) {
  const t = TEXTOS[lang]
  return (
    <section id="sobre" className="seccion">
      <Reveal>
        <TituloMascara>{t.sobre.titulo}</TituloMascara>
      </Reveal>
      <Reveal className="sobre">
        <div className="sobre-txt">
          {t.sobre.parrafos.map(p => <p key={p}>{p}</p>)}
        </div>
        <div className="sobre-stack">
          <h3>{t.sobre.stack}</h3>
          <ul>
            {STACK.map(s => <li key={s}>{s}</li>)}
          </ul>
        </div>
      </Reveal>
    </section>
  )
}
