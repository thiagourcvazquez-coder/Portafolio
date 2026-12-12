import { PERFIL } from '@/lib/data'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-nombre" aria-hidden>{PERFIL.nombre}</div>
      <div className="footer-meta">
        <span>© {new Date().getFullYear()} {PERFIL.nombre}</span>
        <span>{PERFIL.marca} · {PERFIL.ciudad}</span>
      </div>
    </footer>
  )
}
