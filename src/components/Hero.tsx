import { CV_URL } from '@/lib/data'

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-foto">
        <img src="/thiago.jpeg" alt="Thiago Vázquez" width={254} height={254} />
        <span className="nota">ese soy yo</span>
      </div>
      <div>
        <h1>Hola, soy Thiago.</h1>
        <p className="hero-texto">
          Programo en Salta. Hago páginas y sistemas para negocios que necesitan que algo
          <span className="marca"> funcione de verdad</span>: que reserve, que cobre, o que
          se pueda manejar sin depender de nadie.
        </p>
        <p className="hero-texto">
          Antes estuve en Campy, desarrollando software para sitios remotos.
        </p>
        <p className="hero-links">
          <a href="#trabajos">Mirá lo que hice</a>
          <a href={CV_URL} download>Bajar mi CV</a>
        </p>
      </div>
    </section>
  )
}
