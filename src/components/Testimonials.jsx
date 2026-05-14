import { motion } from 'framer-motion'

const testimonials = [
  {
    initials: 'CM',
    name: 'Carlos Mendoza',
    role: 'Cliente desde 2019',
    rating: 5,
    text: 'Llevo 5 años siendo cliente de APEX y simplemente no hay comparación. La atención al detalle es increíble — siempre salgo sintiéndome completamente distinto. Son los mejores en Miami, sin ninguna duda.',
    highlight: '"Los mejores en Miami"',
  },
  {
    initials: 'RS',
    name: 'Roberto Salazar',
    role: 'Cliente desde 2021',
    rating: 5,
    text: 'El ambiente es de primera clase y los barberos son verdaderos artistas. Me recomendaron el Tratamiento Luxury y fue una experiencia completamente diferente a todo lo que había probado antes. Ahora no voy a otro sitio.',
    highlight: '"Verdaderos artistas"',
  },
  {
    initials: 'MA',
    name: 'Miguel Ángel Torres',
    role: 'Cliente desde 2020',
    rating: 5,
    text: 'Desde el primer momento noté que esto era diferente. El servicio es impecable, el trato personalizado y el resultado siempre supera mis expectativas. APEX se ha convertido en mi lugar de confianza absoluta.',
    highlight: '"Supera mis expectativas"',
  },
]

function StarRating({ count = 5 }) {
  return (
    <div className="flex gap-1">
      {[...Array(count)].map((_, i) => (
        <motion.svg
          key={i}
          initial={{ opacity: 0, scale: 0.4 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.06, duration: 0.3, type: 'spring', stiffness: 300 }}
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="#C9A84C"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </motion.svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-noir relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(201,168,76,0.05) 0%, transparent 70%)' }}
      />

      <div className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="text-center mb-16"
        >
          <span className="section-label">— Testimonios —</span>
          <h2 className="section-title">
            Lo que dicen
            <br />
            <span className="gradient-text italic">nuestros clientes.</span>
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -5, transition: { duration: 0.22 } }}
              className="group relative glass-card p-7 flex flex-col gap-5 overflow-hidden"
            >
              {/* Hover accent */}
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

              {/* Quote icon */}
              <div className="text-gold/20 group-hover:text-gold/35 transition-colors duration-300">
                <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>

              {/* Highlight */}
              <p className="gradient-text font-display text-lg font-semibold italic leading-snug">
                {t.highlight}
              </p>

              {/* Body */}
              <p className="text-text-secondary text-sm leading-relaxed flex-1">{t.text}</p>

              {/* Footer */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/[0.06]">
                {/* Avatar */}
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold/40 to-gold-dark/40 flex items-center justify-center shrink-0">
                  <span className="text-text-primary text-xs font-bold font-display">{t.initials}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-text-primary text-sm font-semibold truncate">{t.name}</p>
                  <p className="text-text-secondary text-xs truncate">{t.role}</p>
                </div>
                <StarRating count={t.rating} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Google rating bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.3 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 text-center"
        >
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            <span className="text-text-secondary text-sm">Google Reviews</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#C9A84C">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
            </div>
            <span className="gradient-text font-bold text-xl font-display">4.9</span>
            <span className="text-text-secondary text-sm">/ 5 · 240+ reseñas</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
