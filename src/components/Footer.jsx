import { motion } from 'framer-motion'

const navLinks = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Galería', href: '#galeria' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Reservar', href: '#reservar' },
]

const socials = [
  {
    label: 'Instagram',
    href: 'https://instagram.com',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    href: 'https://facebook.com',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/13055550147',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
]

export default function Footer() {
  return (
    <footer className="bg-noir border-t border-white/[0.06] relative overflow-hidden">
      {/* Ambient glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at top, rgba(201,168,76,0.05) 0%, transparent 70%)' }}
      />

      <div className="section-container py-14 md:py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8 mb-12">
          {/* Brand column */}
          <div className="md:col-span-2">
            <a href="#" className="inline-flex items-center gap-3 group mb-5">
              <div className="w-9 h-9 rounded-xl bg-gold flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M4 4L14 14M14 4L4 14" stroke="#080808" strokeWidth="2.2" strokeLinecap="round" />
                  <circle cx="4" cy="4" r="1.8" fill="#080808" />
                  <circle cx="14" cy="14" r="1.8" fill="#080808" />
                </svg>
              </div>
              <div className="leading-none">
                <span className="block font-display text-[17px] font-bold text-text-primary tracking-[0.12em] uppercase">
                  Apex
                </span>
                <span className="block text-[9px] text-gold tracking-[0.28em] uppercase font-semibold">
                  Barber Co.
                </span>
              </div>
            </a>
            <p className="text-text-secondary text-sm leading-relaxed max-w-xs mb-6">
              Cortes de precisión para el caballero moderno. Experiencia boutique en cada visita desde
              2016 en Miami, Florida.
            </p>
            {/* Socials */}
            <div className="flex items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-text-secondary hover:text-gold hover:border-gold/30 hover:bg-gold/[0.07] transition-all duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav links */}
          <div>
            <p className="text-text-primary text-xs font-semibold tracking-widest uppercase mb-5">
              Navegación
            </p>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-text-secondary hover:text-gold text-sm transition-colors duration-200 hover:translate-x-1 inline-block"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <p className="text-text-primary text-xs font-semibold tracking-widest uppercase mb-5">
              Contacto
            </p>
            <ul className="space-y-3">
              <li className="text-text-secondary text-sm">
                <span className="block text-text-muted text-xs mb-0.5 uppercase tracking-wide">Dirección</span>
                1234 Brickell Ave #200
                <br />
                Miami, FL 33131
              </li>
              <li className="text-text-secondary text-sm">
                <span className="block text-text-muted text-xs mb-0.5 uppercase tracking-wide">Teléfono</span>
                +1 (305) 555-0147
              </li>
              <li className="text-text-secondary text-sm">
                <span className="block text-text-muted text-xs mb-0.5 uppercase tracking-wide">Email</span>
                hola@apexbarber.com
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/[0.06]">
          <p className="text-text-muted text-xs text-center sm:text-left">
            © {new Date().getFullYear()} APEX Barber Co. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-1 text-text-muted text-xs">
            <span>Diseñado con</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="#C9A84C">
              <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z" />
            </svg>
            <span>para el portafolio</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
