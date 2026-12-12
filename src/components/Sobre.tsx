import { PERFIL } from '@/lib/data'
import Reveal from './Reveal'

export default function Sobre() {
  return (
    <section id="sobre" className="seccion">
      <Reveal className="sobre">
        <div className="sobre-top">
          <img className="sobre-foto" src="/thiago.jpeg" alt="Thiago Vazquez" width={168} height={168} loading="lazy" />
          <h2>Hola, soy Thiago</h2>
        </div>
        <div className="sobre-txt">
          <p>
            Soy de {PERFIL.ciudad} y armo sitios y sistemas para negocios reales: desde la landing de un estudio jurídico
            hasta el turnero de una barbería que cobra la seña solo.
          </p>
          <p>
            Pasé por Campy, haciendo software para sitios remotos, y hoy trabajo por mi cuenta con{' '}
            {PERFIL.marca}. Me gusta hablar directo con quien tiene el negocio, entender cómo trabaja y entregar algo que
            pueda usar desde el primer día.
          </p>
        </div>
      </Reveal>
    </section>
  )
}
