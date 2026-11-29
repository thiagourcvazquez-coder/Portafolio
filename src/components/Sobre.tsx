import { PERFIL } from '@/lib/data'
import Reveal from './Reveal'

export default function Sobre() {
  return (
    <section id="sobre" className="seccion">
      <Reveal className="sobre">
        <div className="sobre-foto">
          <img src="/thiago.jpeg" alt="Thiago Vázquez" width={220} height={220} loading="lazy" />
        </div>
        <div className="sobre-txt">
          <p className="eyebrow">Quién está detrás</p>
          <h2>Hola, soy <em>Thiago</em></h2>
          <p>
            Soy de {PERFIL.ciudad} y armo sitios y sistemas para negocios reales: desde la landing de un estudio jurídico
            hasta el turnero de una barbería que cobra la seña solo.
          </p>
          <p>
            Pasé por Campy, haciendo software para sitios remotos, y hoy trabajo por mi cuenta con{' '}
            {PERFIL.marca}. Me gusta hablar directo con quien tiene el negocio, entender cómo trabaja y entregar algo que
            pueda usar desde el primer día.
          </p>
          <p className="sobre-firma">— Thiago</p>
        </div>
      </Reveal>
    </section>
  )
}
