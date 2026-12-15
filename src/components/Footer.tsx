import { PERFIL } from '@/lib/data'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-nombre" aria-hidden>
        {[...PERFIL.nombre].map((c, i) => (
          <span key={i} style={{ ['--i' as string]: i }}>{c === ' ' ? '\u00a0' : c}</span>
        ))}
      </div>
      <div className="footer-meta">
        <span>© {new Date().getFullYear()} {PERFIL.nombre}</span>
        <span>{PERFIL.marca} · {PERFIL.ciudad}</span>
      </div>
    </footer>
  )
}
