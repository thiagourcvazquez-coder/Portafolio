import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import Proyectos from '@/components/Proyectos'
import Sobre from '@/components/Sobre'
import Servicios from '@/components/Servicios'
import Contacto from '@/components/Contacto'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <div className="pagina">
      <Nav />
      <main>
        <Hero />
        <Proyectos />
        <Sobre />
        <Servicios />
        <Contacto />
      </main>
      <Footer />
    </div>
  )
}
