import { PERFIL, PROYECTOS, STACK, TEXTOS, type Lang } from '@/lib/data'
import Contador from './Contador'
import Reveal from './Reveal'
import TituloMascara from './TituloMascara'

export default function Sobre({ lang }: { lang: Lang }) {
  const t = TEXTOS[lang]
  // cifras sacadas del propio sitio, no inventadas
  const datos = [PROYECTOS.length, STACK.length, t.servicios.lista.length]
  return (
    <section id="sobre" className="seccion">
      <Reveal className="sobre">
        <div className="sobre-top">
          <img className="sobre-foto" src="/thiago.jpeg" alt={PERFIL.nombre} width={168} height={168} loading="lazy" />
          <TituloMascara>{t.sobre.titulo}</TituloMascara>
        </div>
        <div className="sobre-txt">
          {t.sobre.parrafos.map(p => <p key={p}>{p}</p>)}
        </div>
      </Reveal>
      <Reveal className="sobre-datos">
        {datos.map((n, i) => (
          <div key={t.sobre.datos[i]} className="dato">
            <strong><Contador valor={n} /></strong>
            <span>{t.sobre.datos[i]}</span>
          </div>
        ))}
      </Reveal>
    </section>
  )
}
